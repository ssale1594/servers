const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

if (!TELEGRAM_BOT_TOKEN) {
  console.error("Error: TELEGRAM_BOT_TOKEN environment variable is required");
  process.exit(1);
}

const API_BASE = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}`;

let offset = 0;

async function getUpdates() {
  const url = `${API_BASE}/getUpdates?offset=${offset}&timeout=30`;
  const response = await fetch(url);
  const data = await response.json();
  if (!data.ok) {
    throw new Error(`getUpdates failed: ${data.description ?? "unknown error"}`);
  }
  return data.result;
}

async function sendMessage(chatId, text) {
  await fetch(`${API_BASE}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text }),
  });
}

async function handleMessage(message) {
  const chatId = message.chat.id;
  const text = message.text ?? "";

  if (text === "/start") {
    await sendMessage(
      chatId,
      "أهلاً وسهلاً! أنا بوت سالم 🤖\nأرسل لي أي رسالة وسأرد عليك."
    );
    return;
  }

  await sendMessage(chatId, `استلمت رسالتك: ${text}`);
}

async function pollLoop() {
  console.log("Telegram bot started, polling for updates...");
  while (true) {
    try {
      const updates = await getUpdates();
      for (const update of updates) {
        offset = update.update_id + 1;
        if (update.message) {
          await handleMessage(update.message);
        }
      }
    } catch (error) {
      console.error("Polling error:", error);
      await new Promise((resolve) => setTimeout(resolve, 5000));
    }
  }
}

pollLoop();
