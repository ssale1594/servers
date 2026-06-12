# Telegram MCP Server

An MCP server that integrates with the Telegram Bot API, enabling AI assistants to send messages, manage chats, and interact with Telegram.

## Setup

### 1. Create a Telegram Bot

1. Open Telegram and search for [@BotFather](https://t.me/BotFather)
2. Send `/newbot` and follow the instructions
3. Copy the bot token provided

### 2. Configure the Server

Set the `TELEGRAM_BOT_TOKEN` environment variable:

```bash
export TELEGRAM_BOT_TOKEN="your-bot-token-here"
```

## Available Tools

| Tool | Description |
|------|-------------|
| `get_me` | Get information about the bot |
| `send_message` | Send a text message to a chat |
| `get_updates` | Retrieve recent messages sent to the bot |
| `get_chat` | Get information about a chat |
| `get_chat_member_count` | Get the number of members in a chat |
| `send_photo` | Send a photo using a URL or file_id |
| `delete_message` | Delete a message from a chat |
| `forward_message` | Forward a message to another chat |
| `pin_message` | Pin a message in a chat |
| `unpin_message` | Unpin a message in a chat |
| `ban_chat_member` | Ban a user from a group or channel |
| `unban_chat_member` | Unban a user from a group or channel |

## Usage with Claude Desktop

Add to your `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "telegram": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-telegram"],
      "env": {
        "TELEGRAM_BOT_TOKEN": "your-bot-token-here"
      }
    }
  }
}
```

## Usage with Claude Code

```bash
TELEGRAM_BOT_TOKEN=your-token npx @modelcontextprotocol/server-telegram
```

## Notes

- The bot must be added to a group/channel before it can send messages there
- For private messages, the user must first send a message to the bot
- `get_updates` uses short polling by default — for production, consider setting up a webhook
