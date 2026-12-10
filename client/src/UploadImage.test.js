import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Upload from "./Upload";

const fs = require("fs");
const path = require("path");

const fixture = (filename) =>
    fs.readFileSync(
        path.join(__dirname, "test-fixtures", filename)
    );

const png = new File(
    [fixture("valid.png")],
    "recipe.png",
    { type: "image/png" }
);

const jpeg = new File(
    [fixture("valid.jpg")],
    "recipe.jpg",
    { type: "image/jpeg" }
);

const gif = new File(
    [fixture("unsupported.gif")],
    "recipe.gif",
    { type: "image/gif" }
);

const webp = new File(
    [fixture("unsupported.webp")],
    "recipe.webp",
    { type: "image/webp" }
);

const oversizedImage = new File(
    [fixture("oversized.jpg")],
    "oversized.jpg",
    { type: "image/jpeg" }
);

beforeEach(() => {
    window.alert = jest.fn();
    global.fetch = jest.fn(() =>
        Promise.resolve({ ok: true, json: () => Promise.resolve({ recipes: [] }) })
    );
});

async function fillFormWithFile(file) {
    const { container } = render(<Upload onRecipeSubmitted={() => {}} />);

    fireEvent.change(screen.getByPlaceholderText("Enter Username..."), { target: { value: "Deandre" } });
    fireEvent.change(screen.getByPlaceholderText("Enter Recipe Name..."), { target: { value: "Toast" } });
    fireEvent.change(screen.getByPlaceholderText("Enter Ingredient..."), { target: { value: "bread" } });
    fireEvent.click(screen.getByRole("button", { name: "Add" }));
    fireEvent.change(screen.getByPlaceholderText("Enter Instructions..."), { target: { value: "Toast it" } });
    fireEvent.change(screen.getByLabelText(/recipe image/i), { target: { files: [file] } });

    if (file.type === "image/png") {
        await screen.findByAltText("Recipe preview");
    }

    return container;
}

async function submit(container) {
    fireEvent.submit(container.querySelector("form"));
    await waitFor(() => expect(global.fetch).toHaveBeenCalledTimes(1));
    return JSON.parse(global.fetch.mock.calls[0][1].body);
}

test("AC1: a valid PNG under 5 MB shows a preview and is sent with the recipe", async () => {
    const container = await fillFormWithFile(png);
    const body = await submit(container);

    expect(body.image).toMatch(/^data:image\/png;base64,/);
});

test("AC2: a non-image file shows a clear error and no image is sent", async () => {
    const txt = new File(["hello"], "notes.txt", { type: "text/plain" });

    const container = await fillFormWithFile(txt);

    expect(screen.getByRole("alert").textContent).toMatch(/JPG or PNG/i);
    expect(screen.queryByAltText("Recipe preview")).toBeNull();

    const body = await submit(container);
    expect(body.image).toBeFalsy();
});

test("AC2a: rejects an unsupported GIF image", () => {
    render(<Upload onRecipeSubmitted={() => {}} />);

    fireEvent.change(screen.getByLabelText(/recipe image/i), {
        target: { files: [gif] },
    });

    expect(screen.getByRole("alert").textContent).toBe(
        "Please choose a JPG or PNG image."
    );

    expect(screen.queryByAltText("Recipe preview")).toBeNull();
});

test("AC2b: rejects an unsupported WEBP image", () => {
    render(<Upload onRecipeSubmitted={() => {}} />);

    fireEvent.change(screen.getByLabelText(/recipe image/i), {
        target: { files: [webp] },
    });

    expect(screen.getByRole("alert").textContent).toBe(
        "Please choose a JPG or PNG image."
    );

    expect(screen.queryByAltText("Recipe preview")).toBeNull();
});

test("AC3: an image larger than 5 MB shows a clear error", () => {
    render(<Upload onRecipeSubmitted={() => {}} />);

    fireEvent.change(screen.getByLabelText(/recipe image/i), {
        target: { files: [oversizedImage] },
    });

    expect(screen.getByRole("alert").textContent).toBe(
        "Image must be 5 MB or smaller."
    );

    expect(screen.queryByAltText("Recipe preview")).toBeNull();
});

test("AC4: a recipe without an image still submits successfully", async () => {
    const { container } = render(
        <Upload onRecipeSubmitted={() => {}} />
    );

    fireEvent.change(screen.getByPlaceholderText("Enter Username..."), {
        target: { value: "Rory" },
    });

    fireEvent.change(screen.getByPlaceholderText("Enter Recipe Name..."), {
        target: { value: "Limeade" },
    });

    fireEvent.change(screen.getByPlaceholderText("Enter Ingredient..."), {
        target: { value: "lime" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Add" }));

    fireEvent.change(screen.getByPlaceholderText("Enter Instructions..."), {
        target: { value: "Mix lime juice with water." },
    });

    fireEvent.submit(container.querySelector("form"));

    await waitFor(() => {
        expect(global.fetch).toHaveBeenCalledTimes(1);
    });

    const submittedRecipe = JSON.parse(
        global.fetch.mock.calls[0][1].body
    );

    expect(submittedRecipe.image).toBe("");
});