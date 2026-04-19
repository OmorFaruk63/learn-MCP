# Learn MCP

This folder is a small hands-on workspace for learning Model Context Protocol (MCP) by running a local server and client.

As of April 19, 2026, the official split npm packages are `@modelcontextprotocol/server` and `@modelcontextprotocol/client`, both at `2.0.0-alpha.2`.

The versions are pinned exactly because the SDK API surface is still moving. This repo also installs `@cfworker/json-schema` explicitly because it is currently a peer dependency of the client package.

## What you will learn here

- What MCP is at a practical level
- How a server exposes `tools`, `resources`, and `prompts`
- How a client discovers and calls those primitives
- How local `stdio` transport works

## Mental model

Think of MCP as a contract between an AI client and an external capability provider:

- `tools` do work
- `resources` provide read-only context
- `prompts` provide reusable message templates
- `transport` is how the client and server talk

## Project structure

- `src/server.ts`: demo MCP server
- `src/client.ts`: demo MCP client
- `package.json`: scripts and dependencies

## Setup

```bash
npm install
```

## Run the demo client

This starts the server as a child process over `stdio`, then the client lists and calls MCP features.

```bash
npm run dev:client
```

## Run the server directly

This is useful when you want to connect it from another MCP client later.

```bash
npm run dev:server
```

## Suggested learning order

1. Read `src/server.ts` first.
2. Notice how each MCP primitive is registered.
3. Run `npm run dev:client`.
4. Read `src/client.ts` and map each client method to the matching server feature.
5. Change one tool or prompt and run the client again.

## Exercises

1. Add a new tool called `compare_primitives` that explains the difference between tools, resources, and prompts.
2. Add a resource that returns your own notes from a local object or JSON file.
3. Add a prompt that generates interview questions about MCP.
4. Replace the demo text with data from a real API or local database.

## Official references

- MCP docs: https://modelcontextprotocol.io/
- SDK docs: https://ts.sdk.modelcontextprotocol.io/
- TypeScript SDK repo: https://github.com/modelcontextprotocol/typescript-sdk
