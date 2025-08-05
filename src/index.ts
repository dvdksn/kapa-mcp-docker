import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

// Initialize the MCP server
const server = new McpServer({
  name: "kapa-mcp-server",
  version: "0.0.1",
});

// Get configuration from environment variables
const apiKey = process.env.KAPA_API_KEY;
const projectId = process.env.KAPA_PROJECT_ID;
const integrationId = process.env.KAPA_INTEGRATION_ID;
const baseUrl = "https://api.kapa.ai";

if (!apiKey || !projectId || !integrationId) {
  console.error("Missing required environment variables: KAPA_API_KEY, KAPA_PROJECT_ID, and KAPA_INTEGRATION_ID");
  process.exit(1);
}

// Register Kapa.ai tools
// IMPORTANT: Replace 'acme' with your actual project name (e.g., 'circleCI', 'stripe', etc.)
server.tool(
  "ask_acme_question",  // TODO: Replace 'acme' with your project name
  "Ask a question about ACME documentation and get an answer",  // TODO: Replace 'ACME' with your project name
  {
    query: z.string().describe("The question about ACME to ask"),  // TODO: Replace 'ACME' with your project name
  },
  async ({ query }) => {
    try {
      const response = await fetch(`${baseUrl}/query/v1/projects/${projectId}/chat/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-API-KEY": apiKey,
        },
        body: JSON.stringify({
          integration_id: integrationId,
          query: query,
        }),
      });

      if (!response.ok) {
        return {
          content: [
            {
              type: "text",
              text: `Error: Kapa.ai API returned ${response.status} - ${response.statusText}`,
            },
          ],
        };
      }

      const data = (await response.json()) as { answer?: string; thread_id?: string; question_answer_id?: string };
      return {
        content: [
          {
            type: "text",
            text: data.answer || "No answer received",
          },
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: "text",
            text: `Error: Failed to call Kapa.ai API - ${error instanceof Error ? error.message : String(error)}`,
          },
        ],
      };
    }
  },
);

server.tool(
  "search_acme_sources",  // TODO: Replace 'acme' with your project name
  "Search ACME documentation sources",  // TODO: Replace 'ACME' with your project name
  {
    query: z.string().describe("The search query to find relevant ACME documentation"),  // TODO: Replace 'ACME' with your project name
  },
  async ({ query }) => {
    try {
      const response = await fetch(`${baseUrl}/query/v1/projects/${projectId}/search/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-API-KEY": apiKey,
        },
        body: JSON.stringify({
          integration_id: integrationId,
          query: query,
        }),
      });

      if (!response.ok) {
        return {
          content: [
            {
              type: "text",
              text: `Error: Kapa.ai API returned ${response.status} - ${response.statusText}`,
            },
          ],
        };
      }

      const data = await response.json();
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(data, null, 2),
          },
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: "text",
            text: `Error: Failed to call Kapa.ai API - ${error instanceof Error ? error.message : String(error)}`,
          },
        ],
      };
    }
  },
);

// Start the server
async function main() {
  console.error("Starting Kapa MCP Server...");
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Kapa MCP Server running");
}

main().catch((error) => {
  console.error("Server error:", error);
  process.exit(1);
});
