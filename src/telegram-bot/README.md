# Telegram Bot (Standalone, 24/7)

A minimal standalone Telegram bot that runs on its own — no Claude Desktop or MCP client required. Uses long polling against the Telegram Bot API.

This is different from `src/telegram`, which is an MCP server meant to be driven by an MCP client (like Claude Desktop). This bot runs independently, suitable for hosting on Railway, Render, or any Node.js host.

## Setup

Set the `TELEGRAM_BOT_TOKEN` environment variable, then:

```bash
npm start
```

## Behavior

- `/start` replies with a welcome message
- Any other message is echoed back

Extend `handleMessage` in `index.js` to add real functionality (price alerts, customer support replies, etc).
