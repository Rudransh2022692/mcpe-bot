const express = require('express');
const mineflayer = require('mineflayer');
const bedrock = require('mineflayer-bedrock');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('<h1>Server Keeper Bot status: ONLINE</h1>');
});

app.listen(PORT, () => {
  console.log(`Web monitoring server listening on port ${PORT}`);
});

function startBot() {
  const bot = mineflayer.createBot({
    host: 'spirit-is-dark.mcsh.gg', // ⚠️ CHANGE THIS to your MCServerHost IP
    port: 19132,                 // ⚠️ CHANGE THIS if your port is different
    username: 'KeeperBot',
  });

  bedrock(bot);

  bot.on('spawn', () => {
    console.log('Success! The KeeperBot has logged into the MCPE server.');
  });

  bot.on('disconnect', () => {
    console.log('Bot disconnected. Retrying in 15 seconds...');
    setTimeout(startBot, 15000);
  });

  bot.on('error', (err) => console.log('Error:', err.message));
}

startBot();
