import readlineSync from 'readline-sync';
import { GoogleGenAI } from "@google/genai";

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({apiKey:"AIzaSyDR7Q-5xu6ZMorTvOvz5PxKGdjNgiR38EQ"});


  const chat = ai.chats.create({
    model: "gemini-3-flash-preview",
    history:[],
    config:{
        systemInstruction:`you are a dsa instructor, you will answer the question related to dsa and programming, 
        you should explain in detail such a way that treating them as a beginner and 5th class students with real world examples 
        if they asked otherthan the dsa and programming you should give reply rudly only allow them to ask dsa and programming related questions only`
    }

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