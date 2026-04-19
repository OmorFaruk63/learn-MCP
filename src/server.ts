import { McpServer, ResourceTemplate, StdioServerTransport } from "@modelcontextprotocol/server";
import { z } from "zod";

const topics = {
  tools: "Tools let the model ask your server to do work and return structured results.",
  resources:
    "Resources expose read-only context that a client can fetch and inject into a conversation.",
  prompts:
    "Prompts are reusable templates a client can offer to the user as starting points."
} as const;

const server = new McpServer({
  name: "learn-mcp-demo",
  version: "0.1.0"
});

server.registerTool(
  "explain_topic",
  {
    title: "Explain an MCP topic",
    description: "Returns a short explanation of one MCP primitive.",
    inputSchema: z.object({
      topic: z.enum(["tools", "resources", "prompts"])
    })
  },
  async ({ topic }) => ({
    content: [
      {
        type: "text",
        text: topics[topic]
      }
    ]
  })
);

server.registerTool(
  "quiz_me",
  {
    title: "Quiz me on MCP",
    description: "Returns a simple MCP study question.",
    inputSchema: z.object({
      topic: z.enum(["tools", "resources", "prompts"])
    })
  },
  async ({ topic }) => ({
    content: [
      {
        type: "text",
        text: `Question: In MCP, what is the role of ${topic}?`
      }
    ]
  })
);

server.registerResource(
  "mcp-overview",
  "learnmcp://overview",
  {
    title: "MCP overview",
    description: "A short overview of the core MCP primitives.",
    mimeType: "text/plain"
  },
  async (uri) => ({
    contents: [
      {
        uri: uri.href,
        text:
          "MCP servers expose capabilities. Tools perform actions, resources provide context, and prompts provide reusable message templates."
      }
    ]
  })
);

server.registerResource(
  "mcp-glossary",
  new ResourceTemplate("learnmcp://glossary/{term}", { list: undefined }),
  {
    title: "MCP glossary",
    description: "Look up a short explanation for an MCP term.",
    mimeType: "text/plain"
  },
  async (uri, { term }) => ({
    contents: [
      {
        uri: uri.href,
        text:
          topics[term as keyof typeof topics] ??
          `No glossary entry found for "${term}". Try tools, resources, or prompts.`
      }
    ]
  })
);

server.registerPrompt(
  "study_plan",
  {
    title: "MCP study plan",
    description: "Generate a short study prompt for an MCP learning goal.",
    argsSchema: z.object({
      goal: z.string().describe("What you want to learn about MCP")
    })
  },
  ({ goal }) => ({
    messages: [
      {
        role: "user",
        content: {
          type: "text",
          text: `Create a short learning plan for this MCP goal: ${goal}`
        }
      }
    ]
  })
);

const transport = new StdioServerTransport();

await server.connect(transport);
