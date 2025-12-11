require("dotenv").config();
const { Client, GatewayIntentBits, Collection } = require("discord.js");
const commandHandler = require("./handlers/commandHandler");
const eventHandler = require("./handlers/eventHandler");
const { loadDatabase } = require("./utils/database");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessageReactions,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildPresences,
  ],
});

client.commands = new Collection();
client.cooldowns = new Collection();

// Load database
loadDatabase();

// Load handlers
commandHandler(client);
eventHandler(client);

client.login(process.env.DISCORD_TOKEN);
