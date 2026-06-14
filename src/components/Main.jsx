import { useActionState, useState } from "react"
import { getRecipeFromAI } from "../../ai";
import ClaudeRecipe from "../Recipe";
export default function Main() {
    const [ingredients, setIngredients] = useState([]);
    function addIngredient(formData) {
        //no need for explicitly wrting event.preventDefault()=>which prevents the page from refreshing..
        const newIngredient = formData.get("ingredient");
        if (newIngredient) {
            setIngredients(prevIngredients => [...prevIngredients, newIngredient])
        }
    }
    function removeIngredient(indexToRemove) {
        setIngredients(prevIngredients =>
            prevIngredients.filter((_, index) => index !== indexToRemove
            ))
    }
    const [recipe, setRecipe] = useState("");
    const [loading,setloading]=useState(false);
    async function generaterecipe() {
        setloading(true)
        const mdRecipe = await getRecipeFromAI(ingredients);
        setRecipe(mdRecipe);
        setloading(false)
    }
    return (
        <main>
            <form action={addIngredient} className="add-ingredient-form" >
                <input type="text" placeholder="e.g. oregano" aria-label="Add ingredients" name="ingredient" />
                <button>+ Add Ingredient</button>
            </form>
            {ingredients.length > 0 ? <h2>Ingredients On Hand:</h2> : null}
            <section>
                <ul>
                    {
                        ingredients.map((ingredient, index) => (
                            <li key={index}>
                                <span>{ingredient}</span>
                                <button className="remove-btn" onClick={() => removeIngredient(index)}>
                                    ✕
                                </button>
                            </li>
                        ))
                    }
                </ul>
                {ingredients.length >= 4 && <div className="get-recipe-container">
                    <div>
                        <h3>Ready for a Recipe?</h3>
                        <p>Generate a recipe from the list of Ingredients..</p>
                    </div>
                    <button onClick={generaterecipe}>{loading ? "Generating..." : "Get a recipe"}</button>
                </div>
                }
            </section>
            {recipe && <ClaudeRecipe recipe={recipe} />}
        </main>
    )
}