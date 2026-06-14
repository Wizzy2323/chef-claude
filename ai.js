import Groq from "groq-sdk";

const groq = new Groq({
    apiKey: import.meta.env.VITE_GROQ_API_KEY,
    dangerouslyAllowBrowser: true 
});

const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make with some or all of those ingredients. You don't need to use every ingredient they mention in your recipe. The recipe can include additional helpings of ingredients they didn't mention, but try to keep them to common kitchen staples (like salt, pepper, oil, water, etc.)

Format your response in markdown to make it visually appealing and professional.
`;

export async function getRecipeFromAI(ingredientsArr) {
    const ingredientsString = ingredientsArr.join(", ");
    try {
        const response = await groq.chat.completions.create({
            messages: [
                { role: "system", content: SYSTEM_PROMPT },
                { role: "user", content: `I have ${ingredientsString}. Please give me a recipe!` },
            ],
            model: "llama-3.3-70b-versatile",
        });
        return response.choices[0].message.content;
    } catch (err) {
        console.error(err.message);
        return "Sorry, I couldn't generate a recipe right now.";
    }
}