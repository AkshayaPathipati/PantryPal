const request = require("supertest");
const { app, Recipe } = require("./server");

const validRecipe = {
    username: "TestUser",
    recipeName: "Test Recipe",
    ingredients: ["flour"],
    instructions: "Mix and cook.",
};

describe("Gabriel's PR5 Image Validation Tests", () => {
    beforeEach(() => {
        jest.spyOn(Recipe, "create").mockResolvedValue({
            _id: "mock-recipe-id",
            ...validRecipe,
        });
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    // AC2: Reject non-image content disguised as a PNG
    test("AC2: Reject non-image content disguised as PNG", async () => {
        const fakeImage = Buffer.from("hello world").toString("base64");

        const response = await request(app)
            .post("/api/recipes")
            .send({
                ...validRecipe,
                image: `data:image/png;base64,${fakeImage}`,
            });

        expect(response.status).toBe(400);
        expect(Recipe.create).not.toHaveBeenCalled();
    });

    // AC3: Accept an image exactly 5 MB
    test("AC3: Accept an image exactly 5 MB", async () => {
        const imageBuffer = Buffer.alloc(5 * 1024 * 1024);
        const image = `data:image/png;base64,${imageBuffer.toString("base64")}`;

        const response = await request(app)
            .post("/api/recipes")
            .send({
                ...validRecipe,
                image,
            });

        expect(response.status).toBe(201);
        expect(Recipe.create).toHaveBeenCalled();
    });
});