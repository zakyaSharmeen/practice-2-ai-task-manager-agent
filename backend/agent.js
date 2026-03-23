// import { client } from "./openai.js";
// import { Agent, run } from "@openai/agents";

// const helloAgent = new Agent({
//   name: "HelloAgent",
//   instructions:
//     "You are a helpful assistant that greets the user with their name and says positive thoughts.",
//   model: "gpt-4o",
// });

// //  pass client explicitly
// async function main(userInput) {
//   const result = await run(helloAgent, userInput, {
//     client,
//   });
//   console.log(
//     "Agent response:::::::::::::::::::::::::::::::::::::::::::",
//     result.finalOutput,
//   );
// }

// main("hii my name is radha rani");
///////////////////////////////////////////////////////////////////////////////////////////

import { client } from "./openai.js";

export async function runAgent(userInput) {
  const prompt = `
You are an AI task agent.

Convert user input into a JSON array of actions.

Actions allowed:
- ADD
- DELETE
- UPDATE

Format:
[
  { "action": "ADD", "task": "gym" },
  { "action": "DELETE", "task": "scrolling" }
]

Rules:
- Always return JSON array
- No explanation
- Keep tasks short

User input:
${userInput}
`;

  const response = await client.responses.create({
    model: "openai/gpt-4.1-mini",
    input: prompt,
  });

  const text = response.output[0].content[0].text;

  try {
    return JSON.parse(text);
  } catch {
    return [];
  }
}

// async function test() {
//   console.log(await runAgent("add riding and delete sleeping"));
// }

// test();
