const fs = require("fs");
const path = require("path");
const request = require("supertest");
const { app, Recipe } = require("./server");
const User = require("./User");

const validRecipe = {
    username: "TestUser",
    recipeName: "Test Recipe",
    ingredients: ["flour"],
    instructions: "Mix and cook.",
};

const fixture = (filename) =>
    fs
        .readFileSync(path.join(__dirname, "test-fixtures", filename))
        .toString("base64");

const jpegBase64 = fixture("valid.jpg");
const pngBase64 = fixture("valid.png");
const oversizedJpegBase64 = fixture("oversized.jpg");
const gifBase64 = fixture("unsupported.gif");
const webpBase64 = fixture("unsupported.webp");

describe("Bug Fix and Image Validation Tests", () => {

    beforeEach(() => {
        jest.spyOn(User, "findOne").mockResolvedValue(null);

        jest.spyOn(User, "create").mockResolvedValue({
            _id: "mock-user-id",
            email: "notanemail2026xyz"
        });

        jest.spyOn(Recipe, "create").mockResolvedValue({
            _id: "mock-recipe-id",
            ...validRecipe,
            image: "",
        });
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    test("GE-06: Reject invalid email registration", async () => {
        const response = await request(app)
            .post("/api/register")
            .send({
                email: "notanemail2026xyz",
                password: "TestPassword123!"
            });
        
        expect(response.status).toBe(400);
        expect(response.body.message).toBe("Invalid email format.");
    });

    test("GE-07: Reject whitespace-only recipe name", async() => {
        const response = await request(app)
            .post("/api/recipes")
            .send({
                username: "Gabriel",
                recipeName: "   "
            });

        expect(response.status).toBe(400);
        expect(response.body.message).toBe("Recipe name cannot be empty.");
    });

    test("AC1: Accept a valid JPEG image", async () => {
        const image = `data:image/jpeg;base64,${jpegBase64}`;

        const response = await request(app)
            .post("/api/recipes")
            .send({
                ...validRecipe,
                image,
            });

        expect(response.status).toBe(201);
        expect(Recipe.create).toHaveBeenCalled();
    });

    test("AC1: Accept a valid PNG image", async () => {
        const image = `data:image/png;base64,${pngBase64}`;

        const response = await request(app)
            .post("/api/recipes")
            .send({
                ...validRecipe,
                image,
            });

        expect(response.status).toBe(201);
        expect(Recipe.create).toHaveBeenCalled();
    });

    test("AC2: Reject a GIF image", async () => {
        const image = `data:image/gif;base64,${gifBase64}`;

        const response = await request(app)
            .post("/api/recipes")
            .send({
                ...validRecipe,
                image,
            });

        expect(response.status).toBe(400);
        expect(response.body.message).toBe(
            "Image must be a valid JPEG or PNG file."
        );
    });

    test("AC2: Reject a WEBP image", async () => {
        const image = `data:image/webp;base64,${webpBase64}`;

        const response = await request(app)
            .post("/api/recipes")
            .send({
                ...validRecipe,
                image,
            });

        expect(response.status).toBe(400);
        expect(response.body.message).toBe(
            "Image must be a valid JPEG or PNG file."
        );
    });

    test("AC3: Reject an image larger than 5 MB", async () => {
        const image = `data:image/png;base64,${oversizedJpegBase64}`;

        const response = await request(app)
            .post("/api/recipes")
            .send({
                ...validRecipe,
                image,
            });

        expect(response.status).toBe(400);
        expect(response.body.message).toBe(
            "Image must be 5 MB or smaller."
        );
    });

    test("AC4: Accept a recipe without an image", async () => {
        const response = await request(app)
            .post("/api/recipes")
            .send(validRecipe);

        expect(response.status).toBe(201);
        expect(Recipe.create).toHaveBeenCalledWith(
            expect.objectContaining({
                image: "",
            })
        );
    });

    test("Delete a recipe successfully", async () => {
        jest.spyOn(Recipe, "findByIdAndDelete").mockResolvedValue({
            _id: "mock-recipe-id",
            recipeName: "Test Recipe",
        });

        const response = await request(app)
            .delete("/api/recipes/mock-recipe-id");

        expect(response.status).toBe(200);
        expect(response.body.message).toBe(
            "Recipe deleted successfully."
        );
        expect(Recipe.findByIdAndDelete).toHaveBeenCalledWith(
            "mock-recipe-id"
        );
    });
});