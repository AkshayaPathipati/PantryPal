import { render, screen, fireEvent } from "@testing-library/react";
import Upload from "./Upload";

// #184: tests for AC5.
// If someone double clicks Submit while their image is still uploading,
// the app should only send the recipe once so no duplicate gets saved.

// fills out the whole form and attaches a small PNG
async function fillFormWithImage() {
    const { container } = render(<Upload onRecipeSubmitted={() => {}} />);

    fireEvent.change(screen.getByPlaceholderText("Enter Username..."), { target: { value: "Ubay" } });
    fireEvent.change(screen.getByPlaceholderText("Enter Recipe Name..."), { target: { value: "Limeade" } });
    fireEvent.change(screen.getByPlaceholderText("Enter Ingredient..."), { target: { value: "lime" } });
    fireEvent.click(screen.getByRole("button", { name: "Add" }));
    fireEvent.change(screen.getByPlaceholderText("Enter Instructions..."), { target: { value: "Mix lime juice with water." } });

    const png = new File(["fake-png"], "limeade.png", { type: "image/png" });
    fireEvent.change(screen.getByLabelText(/recipe image/i), { target: { files: [png] } });

    // wait until the image preview shows up
    await screen.findByAltText("Recipe preview");

    return container;
}

beforeEach(() => {
    window.alert = jest.fn();
    // this request never finishes, so the upload stays "pending"
    global.fetch = jest.fn(() => new Promise(() => {}));
});

test("AC5: double clicking Submit with an image only sends the recipe once", async () => {
    const container = await fillFormWithImage();

    // click submit twice really fast
    const form = container.querySelector("form");
    fireEvent.submit(form);
    fireEvent.submit(form);

    // only one request should go out, and it should have the image in it
    expect(global.fetch).toHaveBeenCalledTimes(1);
    const sentRecipe = JSON.parse(global.fetch.mock.calls[0][1].body);
    expect(sentRecipe.image).toMatch(/^data:image\/png;base64,/);
});

test("AC5: Submit button is locked while the image upload is pending", async () => {
    const container = await fillFormWithImage();

    fireEvent.submit(container.querySelector("form"));

    // the button should say Submitting... and be disabled so it can't be clicked again
    const button = screen.getByRole("button", { name: "Submitting..." });
    expect(button.disabled).toBe(true);
});