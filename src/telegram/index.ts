#!/usr/bin/env node

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

if (!TELEGRAM_BOT_TOKEN) {
  console.error("Error: TELEGRAM_BOT_TOKEN environment variable is required");
  process.exit(1);
}

const TELEGRAM_API_BASE = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}`;

async function telegramRequest(method: string, params: Record<string, unknown> = {}): Promise<unknown> {
  const url = `${TELEGRAM_API_BASE}/${method}`;
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });

  const data = (await response.json()) as { ok: boolean; result?: unknown; description?: string };

  if (!data.ok) {
    throw new Error(`Telegram API error: ${data.description ?? "Unknown error"}`);
  }

  return data.result;
}

const server = new Server(
  { name: "telegram-server", version: "0.1.0" },
  { capabilities: { tools: {} } }
);

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "send_message",
        description: "Send a text message to a Telegram chat",
        inputSchema: {
          type: "object",
          properties: {
            chat_id: {
              type: ["string", "number"],
              description: "Unique identifier for the target chat or username (@channelusername)",
            },
            text: {
              type: "string",
              description: "Text of the message to be sent",
            },
            parse_mode: {
              type: "string",
              enum: ["Markdown", "MarkdownV2", "HTML"],
              description: "Mode for parsing entities in the message text",
            },
            reply_to_message_id: {
              type: "number",
              description: "If the message is a reply, ID of the original message",
            },
          },
          required: ["chat_id", "text"],
        },
      },
      {
        name: "get_me",
        description: "Get basic information about the bot",
        inputSchema: {
          type: "object",
          properties: {},
        },
      },
      {
        name: "get_updates",
        description: "Get recent updates (messages) received by the bot",
        inputSchema: {
          type: "object",
          properties: {
            offset: {
              type: "number",
              description: "Identifier of the first update to be returned",
            },
            limit: {
              type: "number",
              description: "Limits the number of updates to be retrieved (1-100, default 10)",
            },
            timeout: {
              type: "number",
              description: "Timeout in seconds for long polling (0 for short polling)",
            },
          },
        },
      },
      {
        name: "get_chat",
        description: "Get information about a chat (group, channel, or user)",
        inputSchema: {
          type: "object",
          properties: {
            chat_id: {
              type: ["string", "number"],
              description: "Unique identifier for the target chat or username (@channelusername)",
            },
          },
          required: ["chat_id"],
        },
      },
      {
        name: "get_chat_member_count",
        description: "Get the number of members in a chat",
        inputSchema: {
          type: "object",
          properties: {
            chat_id: {
              type: ["string", "number"],
              description: "Unique identifier for the target chat",
            },
          },
          required: ["chat_id"],
        },
      },
      {
        name: "send_photo",
        description: "Send a photo to a Telegram chat using a URL or file_id",
        inputSchema: {
          type: "object",
          properties: {
            chat_id: {
              type: ["string", "number"],
              description: "Unique identifier for the target chat",
            },
            photo: {
              type: "string",
              description: "Photo URL or file_id to send",
            },
            caption: {
              type: "string",
              description: "Photo caption (0-1024 characters)",
            },
            parse_mode: {
              type: "string",
              enum: ["Markdown", "MarkdownV2", "HTML"],
              description: "Mode for parsing entities in the caption",
            },
          },
          required: ["chat_id", "photo"],
        },
      },
      {
        name: "delete_message",
        description: "Delete a message in a chat",
        inputSchema: {
          type: "object",
          properties: {
            chat_id: {
              type: ["string", "number"],
              description: "Unique identifier for the target chat",
            },
            message_id: {
              type: "number",
              description: "Identifier of the message to delete",
            },
          },
          required: ["chat_id", "message_id"],
        },
      },
      {
        name: "forward_message",
        description: "Forward a message from one chat to another",
        inputSchema: {
          type: "object",
          properties: {
            chat_id: {
              type: ["string", "number"],
              description: "Unique identifier for the target chat",
            },
            from_chat_id: {
              type: ["string", "number"],
              description: "Unique identifier for the chat where the original message was sent",
            },
            message_id: {
              type: "number",
              description: "Message identifier in the chat specified in from_chat_id",
            },
          },
          required: ["chat_id", "from_chat_id", "message_id"],
        },
      },
      {
        name: "pin_message",
        description: "Pin a message in a group, supergroup, or channel chat",
        inputSchema: {
          type: "object",
          properties: {
            chat_id: {
              type: ["string", "number"],
              description: "Unique identifier for the target chat",
            },
            message_id: {
              type: "number",
              description: "Identifier of a message to pin",
            },
            disable_notification: {
              type: "boolean",
              description: "Pass true to pin message silently",
            },
          },
          required: ["chat_id", "message_id"],
        },
      },
      {
        name: "unpin_message",
        description: "Unpin a message in a group, supergroup, or channel chat",
        inputSchema: {
          type: "object",
          properties: {
            chat_id: {
              type: ["string", "number"],
              description: "Unique identifier for the target chat",
            },
            message_id: {
              type: "number",
              description: "Identifier of the message to unpin",
            },
          },
          required: ["chat_id"],
        },
      },
      {
        name: "ban_chat_member",
        description: "Ban a user from a group, supergroup, or channel",
        inputSchema: {
          type: "object",
          properties: {
            chat_id: {
              type: ["string", "number"],
              description: "Unique identifier for the target group or username of the target supergroup or channel",
            },
            user_id: {
              type: "number",
              description: "Unique identifier of the target user",
            },
            until_date: {
              type: "number",
              description: "Date when the user will be unbanned (Unix timestamp). Ban is permanent if 0 or not specified.",
            },
          },
          required: ["chat_id", "user_id"],
        },
      },
      {
        name: "unban_chat_member",
        description: "Unban a previously banned user in a supergroup or channel",
        inputSchema: {
          type: "object",
          properties: {
            chat_id: {
              type: ["string", "number"],
              description: "Unique identifier for the target group or channel",
            },
            user_id: {
              type: "number",
              description: "Unique identifier of the target user",
            },
          },
          required: ["chat_id", "user_id"],
        },
      },
    ],
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  if (!args && name !== "get_me") {
    throw new Error(`No arguments provided for tool: ${name}`);
  }

  const params = (args ?? {}) as Record<string, unknown>;

  try {
    let result: unknown;

    switch (name) {
      case "get_me":
        result = await telegramRequest("getMe");
        break;

      case "send_message":
        result = await telegramRequest("sendMessage", {
          chat_id: params.chat_id,
          text: params.text,
          ...(params.parse_mode ? { parse_mode: params.parse_mode } : {}),
          ...(params.reply_to_message_id ? { reply_to_message_id: params.reply_to_message_id } : {}),
        });
        break;

      case "get_updates":
        result = await telegramRequest("getUpdates", {
          ...(params.offset !== undefined ? { offset: params.offset } : {}),
          ...(params.limit !== undefined ? { limit: params.limit } : { limit: 10 }),
          ...(params.timeout !== undefined ? { timeout: params.timeout } : {}),
        });
        break;

      case "get_chat":
        result = await telegramRequest("getChat", { chat_id: params.chat_id });
        break;

      case "get_chat_member_count":
        result = await telegramRequest("getChatMemberCount", { chat_id: params.chat_id });
        break;

      case "send_photo":
        result = await telegramRequest("sendPhoto", {
          chat_id: params.chat_id,
          photo: params.photo,
          ...(params.caption ? { caption: params.caption } : {}),
          ...(params.parse_mode ? { parse_mode: params.parse_mode } : {}),
        });
        break;

      case "delete_message":
        result = await telegramRequest("deleteMessage", {
          chat_id: params.chat_id,
          message_id: params.message_id,
        });
        break;

      case "forward_message":
        result = await telegramRequest("forwardMessage", {
          chat_id: params.chat_id,
          from_chat_id: params.from_chat_id,
          message_id: params.message_id,
        });
        break;

      case "pin_message":
        result = await telegramRequest("pinChatMessage", {
          chat_id: params.chat_id,
          message_id: params.message_id,
          ...(params.disable_notification !== undefined ? { disable_notification: params.disable_notification } : {}),
        });
        break;

      case "unpin_message":
        result = await telegramRequest("unpinChatMessage", {
          chat_id: params.chat_id,
          ...(params.message_id !== undefined ? { message_id: params.message_id } : {}),
        });
        break;

      case "ban_chat_member":
        result = await telegramRequest("banChatMember", {
          chat_id: params.chat_id,
          user_id: params.user_id,
          ...(params.until_date !== undefined ? { until_date: params.until_date } : {}),
        });
        break;

      case "unban_chat_member":
        result = await telegramRequest("unbanChatMember", {
          chat_id: params.chat_id,
          user_id: params.user_id,
        });
        break;

      default:
        throw new Error(`Unknown tool: ${name}`);
    }

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(result, null, 2),
        },
      ],
    };
  } catch (error) {
    return {
      content: [
        {
          type: "text",
          text: `Error: ${error instanceof Error ? error.message : String(error)}`,
        },
      ],
      isError: true,
    };
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Telegram MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error in main():", error);
  process.exit(1);
});
