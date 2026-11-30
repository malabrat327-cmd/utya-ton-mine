require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');

const token = process.env.BOT_TOKEN;
const webAppUrl = 'https://malabrat327-cmd.github.io/utya-ton-mine/';

if (!token) {
  console.error('Укажите BOT_TOKEN в переменных окружения (.env)');
  process.exit(1);
}

const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start(?: (.+))?/, async (msg, match) => {
  const chatId = msg.chat.id;
  const referrerId = match && match[1] ? match[1].trim() : null;
  const firstName = msg.from?.first_name || 'майнер';

  // Здесь можно сохранить пользователя и referrerId в базу данных (если referrerId && String(referrerId) !== String(msg.from.id))
  const refNote = referrerId ? `\n👥 Вы пришли по приглашению ID: <code>${referrerId}</code>` : '';

  await bot.sendMessage(
    chatId,
    `🦆 Привет, <b>${firstName}</b>! Добро пожаловать в <b>Utya TON Mine</b>.\n\n` +
      `Собирай $UTYA каждые 3 часа, подключай бусты и приглашай друзей.${refNote}`,
    {
      parse_mode: 'HTML',
      reply_markup: {
        inline_keyboard: [
          [{ text: '🚀 Запустить Utya TON Mine', web_app: { url: webAppUrl } }]
        ]
      }
    }
  );
});

console.log('Бот Utya TON Mine запущен...');
const http = require('http');

const port = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Utya TON Mine bot is running');
}).listen(port, () => {
  console.log(`HTTP health server listening on port ${port}`);
});
