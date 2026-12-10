import * as React from "react";
import Recipe from "./Recipe.js";

function Upload({ onRecipeSubmitted, }: { onRecipeSubmitted: () => void; }) {
    const [username, setUsername] = React.useState("");
    const [recipeName, setRecipeName] = React.useState("");
    const [instructions, setInstructions] = React.useState("");

    // Stores the ingredient currently being typed.
    const [ingredient, setIngredient] = React.useState("");

    // Stores the ingredients added to this recipe.
    const [ingredients, setIngredients] = React.useState<string[]>([]);

    // FIX #124: tracks whether a submission is in progress so double-clicks only send one request.
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const submittingRef = React.useRef(false);

    // #168: stores the chosen image as a data URL, its file name, and any validation error.
    const [image, setImage] = React.useState("");
    const [imageName, setImageName] = React.useState("");
    const [imageError, setImageError] = React.useState("");

    // Updates the matching form field when the user types.
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.currentTarget;

        if (name === "username") {
            setUsername(value);
        } else if (name === "recipeName") {
            setRecipeName(value);
        } else if (name === "instructions") {
            setInstructions(value);
        }
    };

   // FIX #147: skip ingredients already in the list (ignores capitalization).
    const addIngredient = () => {
        const newIngredient = ingredient.trim();

        if (newIngredient === "") {
            return;
        }

        const alreadyAdded = ingredients.some(
            (item) => item.toLowerCase() === newIngredient.toLowerCase()
        );

        if (alreadyAdded) {
            alert(`"${newIngredient}" is already in the list.`);
            setIngredient("");
            return;
        }

        setIngredients([...ingredients, newIngredient]);
        setIngredient("");
    };

    // Allows Enter to add an ingredient without submitting the form.
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            e.preventDefault();
            addIngredient();
        }
    };

    // Removes an ingredient from the recipe.
    const deleteIngredient = (indexToDelete: number) => {
        setIngredients(
            ingredients.filter((_, index) => index !== indexToDelete)
        );
    };

    // #168: accepts only JPG/PNG up to 5 MB, then reads the file as a data URL.
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.currentTarget.files?.[0];
        setImageError("");

        if (!file) {
            setImage("");
            setImageName("");
            return;
        }

        const allowedTypes = ["image/jpeg", "image/png"];
        const maxSize = 5 * 1024 * 1024;

        if (!allowedTypes.includes(file.type)) {
            setImageError("Please choose a JPG or PNG image.");
            e.currentTarget.value = "";
            return;
        }

        if (file.size > maxSize) {
            setImageError("Image must be 5 MB or smaller.");
            e.currentTarget.value = "";
            return;
        }

        const reader = new FileReader();

        reader.onload = () => {
            if (typeof reader.result === "string") {
                setImage(reader.result);
                setImageName(file.name);
            }
        };

        reader.onerror = () => {
            setImageError("The image could not be read. Please try another file.");
            setImage("");
            setImageName("");
        };

        reader.readAsDataURL(file);
    };

    // Clears the form after a successful submission.
    const resetForm = () => {
        setUsername("");
        setRecipeName("");
        setInstructions("");
        setIngredients([]);
        setIngredient("");
        setImage("");
        setImageName("");
        setImageError("");
    };

    // Sends the recipe to the backend.
    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        if (ingredients.length === 0) {
            alert("Please add at least one ingredient.");
            return;
        }
        
        // FIX #124: ignore extra clicks while a request is already sending.
        if (submittingRef.current) {
            return;
        }
        submittingRef.current = true;
        setIsSubmitting(true);

        try {
            const recipe = new Recipe(
                username,
                recipeName,
                ingredients,
                instructions,
                image
            );

            const response = await fetch(
                "https://pantrypal-hnep.onrender.com/api/recipes",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(recipe),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to submit recipe."
                );
            }

            alert("Successfully submitted recipe!");

            resetForm();

            // Refreshes the submitted recipes in App.js.
            onRecipeSubmitted();
        } catch (error) {
            console.error("Error submitting recipe:", error);

            const message =
                error instanceof Error
                    ? error.message
                    : "An unexpected error occurred.";

            alert("Failed to submit recipe: " + message);
        } finally {
            // FIX #124: unlock the form once the request finishes.
            submittingRef.current = false;
            setIsSubmitting(false);
        }
    }; 

    return (
        <form onSubmit={handleSubmit}>
            <div className="col-auto">
                {/* Username input */}
                <label>Username:</label>

                <input
                    type="text"
                    name="username"
                    className="form-control"
                    placeholder="Enter Username..."
                    value={username}
                    onChange={handleChange}
                    required
                />

                <br />

                {/* Recipe name input */}
                <label>Recipe Name:</label>

                <input
                    type="text"
                    name="recipeName"
                    className="form-control"
                    placeholder="Enter Recipe Name..."
                    value={recipeName}
                    onChange={handleChange}
                    required
                />

                <br />

                {/* Ingredient input */}
                <label>Recipe Ingredients:</label>

                <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Ingredient..."
                    value={ingredient}
                    onChange={(e) => setIngredient(e.target.value)}
                    onKeyDown={handleKeyDown}
                />

                <button type="button" onClick={addIngredient}>
                    Add
                </button>

                {/* Displays the ingredients in the recipe. */}
                <ul>
                    {ingredients.map((item, index) => (
                        <li key={index}>
                            {item}

                            <button
                                type="button"
                                onClick={() => deleteIngredient(index)}
                            >
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>

                {/* Recipe instructions */}
                <label>Instructions:</label>

                <br />

                <textarea
                    name="instructions"
                    className="form-control"
                    placeholder="Enter Instructions..."
                    value={instructions}
                    onChange={handleChange}
                    rows={3}
                    required
                />

                <br />

                {/* #168: optional recipe image */}
                <label htmlFor="recipe-image">Recipe Image (optional):</label>

                <input
                    id="recipe-image"
                    type="file"
                    accept="image/jpeg,image/png"
                    onChange={handleImageChange}
                />

                {imageError && <p role="alert">{imageError}</p>}

                {imageName && <p>Selected image: {imageName}</p>}

                {image && <img src={image} alt="Recipe preview" width="300" />}

                <br />

                {/* Submits the completed recipe. FIX #124: disabled while sending. */}
                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? "Submitting..." : "Submit Recipe :D"}
                </button>
            </div>
        </form>
    );
}

export default Upload;
