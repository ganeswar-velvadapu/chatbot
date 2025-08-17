// imports
import { configDotenv } from "dotenv";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HumanMessage, AIMessage } from "@langchain/core/messages";
import { ChatPromptTemplate, MessagesPlaceholder } from "@langchain/core/prompts";
import readline from "readline";

configDotenv()

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

function askUser(query) {
    return new Promise((resolve) => {
        rl.question(query, (answer) => resolve(answer));
    });
}


// define model
const model = new ChatGoogleGenerativeAI(
    {
        model: "gemini-1.5-pro",
        temperature: 1,
        apiKey: process.env.GOOGLE_API_KEY
    }
)


// chat history 
const chat_history = []


// define prompt template
const promptTemplate = ChatPromptTemplate.fromMessages([
    ["system", "You are a DSA coding assistant. You should answer only DSA questions not any other questions."],
    new MessagesPlaceholder("mssgs")
])




// while loop ask user input and store response as AI Message and input as HumanMessage
while (true) {
    const userInput = await askUser("Please enter your input: ");
    if (userInput === "exit") {
        rl.close();
        break;
    }

    chat_history.push(new HumanMessage(userInput))

    // rebuild prompt every time 
    const prompt = await promptTemplate.invoke({
        mssgs: chat_history,
    });

    const response = await model.invoke(prompt)

    chat_history.push(new AIMessage(response.content))

    console.log(response.content)


}
