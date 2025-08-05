# Kapa MCP Server

A Model Context Protocol (MCP) server that provides access to Kapa.ai's documentation and Q&A capabilities.

## Features

- **ask_kapa_question**: Query Kapa.ai's chat API for answers
- **search_kapa_sources**: Search through Kapa.ai documentation sources

## Prerequisites

- Docker
- Kapa.ai API credentials:
  - `KAPA_API_KEY`
  - `KAPA_PROJECT_ID`
  - `KAPA_INTEGRATION_ID`

## Running with Docker

1. Build the Docker image:
   ```bash
   docker build -t kapa-mcp-server .
   ```

2. Run the container with your API credentials:
   ```bash
   docker run -e KAPA_API_KEY=your_api_key \
              -e KAPA_PROJECT_ID=your_project_id \
              -e KAPA_INTEGRATION_ID=your_integration_id \
              kapa-mcp-server
   ```

## Using with MCP Clients

### Claude Desktop

Add to your Claude Desktop configuration:

```json
{
  "mcpServers": {
    "kapa": {
      "command": "docker",
      "args": [
        "run", "-i", "--rm",
        "-e", "KAPA_API_KEY=your_api_key",
        "-e", "KAPA_PROJECT_ID=your_project_id",
        "-e", "KAPA_INTEGRATION_ID=your_integration_id",
        "kapa-mcp-server"
      ]
    }
  }
}
```

### Other MCP Clients

The server communicates via stdio, so it can be integrated with any MCP-compatible client by running the Docker container with the appropriate environment variables.

## Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Build TypeScript:
   ```bash
   npm run build
   ```

3. Run locally:
   ```bash
   KAPA_API_KEY=your_api_key \
   KAPA_PROJECT_ID=your_project_id \
   KAPA_INTEGRATION_ID=your_integration_id \
   npm start
   ```

## Testing

Test with MCP Inspector:
```bash
KAPA_API_KEY=your_api_key \
KAPA_PROJECT_ID=your_project_id \
KAPA_INTEGRATION_ID=your_integration_id \
npx @modelcontextprotocol/inspector dist/index.js
```
