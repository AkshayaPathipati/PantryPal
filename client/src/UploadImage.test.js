import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Upload from "./Upload";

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
    const png = new File(["fake-png"], "toast.png", { type: "image/png" });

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
