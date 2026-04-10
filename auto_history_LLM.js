import readlineSync from 'readline-sync';
import { GoogleGenAI } from "@google/genai";

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({apiKey:"AIzaSyDR7Q-5xu6ZMorTvOvz5PxKGdjNgiR38EQ"});


  const chat = ai.chats.create({
    model: "gemini-3-flash-preview",
    history:[],

});

async function chatting(){
    while(true){
        let query = readlineSync.question('ask me anything --->');
         const response=await chat.sendMessage({
    message: query,
  });
        
    console.log(response.text);
    }
}
chatting();