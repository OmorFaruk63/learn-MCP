import { Client, StdioClientTransport } from "@modelcontextprotocol/client";

const transport = new StdioClientTransport({
  command: process.execPath,
  args: ["--import", "tsx", "src/server.ts"]
});

const client = new Client({
  name: "learn-mcp-client",
  version: "0.1.0"
});

await client.connect(transport);

const tools = await client.listTools();
const resources = await client.listResources();
const resourceTemplates = await client.listResourceTemplates();
const prompts = await client.listPrompts();

console.log("\nAvailable tools:");
console.log(tools.tools.map((tool) => `- ${tool.name}`).join("\n"));

console.log("\nAvailable resources:");
console.log(resources.resources.map((resource) => `- ${resource.uri}`).join("\n"));

console.log("\nAvailable resource templates:");
console.log(resourceTemplates.resourceTemplates.map((resource) => `- ${resource.uriTemplate}`).join("\n"));

console.log("\nAvailable prompts:");
console.log(prompts.prompts.map((prompt) => `- ${prompt.name}`).join("\n"));

const explanation = await client.callTool({
  name: "explain_topic",
  arguments: {
    topic: "tools"
  }
});

console.log("\nTool call result:");
console.dir(explanation.content, { depth: null });

const glossary = await client.readResource({
  uri: "learnmcp://glossary/resources"
});

console.log("\nResource read result:");
console.dir(glossary.contents, { depth: null });

const prompt = await client.getPrompt({
  name: "study_plan",
  arguments: {
    goal: "understand how tools, resources, and prompts differ"
  }
});

console.log("\nPrompt result:");
console.dir(prompt.messages, { depth: null });

await client.close();
