import { GoogleGenAI } from "@google/genai";

import readlineSync from 'readline-sync';


// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({apiKey:"AIzaSyD4V2c3f-WJLHo2IqPKd9wThsVUZgCEKsU"});
const history = [];
async function main(query) {
    history.push({role:"user",parts:[{text:query}]})
  const response = await ai.models.generateContent({
    
    model: "gemini-3-flash-preview",
    contents: history,
  });
  history.push({role:"model",parts:[{text:response.text}]}),
  console.log('\n');
  console.log(response.text);
}


async function chatting(){
    while(true){
        let query = readlineSync.question('ask me anything --->');
        
        await main(query);
    }
}
chatting();

// import { GoogleGenAI } from "@google/genai";

// const ai = new GoogleGenAI({});

// async function main() {
//   const response = await ai.models.generateContent({
//     model: "gemini-3-flash-preview",
//     contents: "Explain how AI works in a few words",
//   });
//   console.log(response.text);
// }

// await main();

