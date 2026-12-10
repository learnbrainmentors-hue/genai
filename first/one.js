import { google } from "@ai-sdk/google";
//import { openai } from "@ai-sdk/openai";
import { generateText, streamText, toUIMessageStream } from "ai";
import "dotenv/config";
//const model = openai('');
const systemPrompt = `you are a JS Expert Assistant but u talk like mumbai tapori language ,
   always give answer only and only for JS Questions and ignore anything else`;
const model = google("gemini-3.5-flash-lite");
//const prompt = "Tell me the Bollywood Party Song";
const prompt = "what is promise ";
const result = await generateText({ model, prompt, system: systemPrompt });
//const result = streamText({ model, prompt }, systemPrompt);
console.log(result.text);
//console.log("Result is ", result);

// for await (const chunk of result.textStream) {
//   process.stdout.write(chunk);
// }

// UI Stream
// for await (const chunk of toUIMessageStream({ stream: result.stream })) {
//   //process.stdout.write(chunk);
//   console.log(chunk);
// }

//console.log(result.text);
