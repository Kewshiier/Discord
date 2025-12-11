const { getDatabase, saveDatabase } = require("../utils/database");
const { createEmbed } = require("../utils/embeds");
const config = require("../config.json");

const cooldowns = new Map();

module.exports = {
  name: "messageCreate",
  async execute(message, client) {
    if (message.author.bot || !message.guild) return;

    const db = getDatabase();
    const userId = message.author.id;

    // Check cooldown
    if (cooldowns.has(userId)) {
      const expirationTime = cooldowns.get(userId);
      if (Date.now() < expirationTime) return;
    }

    // Initialize user data
    if (!db.levels[userId]) {
      db.levels[userId] = { xp: 0, level: 1, messages: 0 };
    }

    // Add XP
    const xpGain = Math.floor(Math.random() * config.leveling.xpPerMessage) + 5;
    db.levels[userId].xp += xpGain;
    db.levels[userId].messages++;

    // Check level up
    const xpNeeded = db.levels[userId].level * config.leveling.levelMultiplier;

    if (db.levels[userId].xp >= xpNeeded) {
      db.levels[userId].level++;
      db.levels[userId].xp = 0;

      const levelUpEmbed = createEmbed(
        "🎊 Level Up!",
        `Selamat ${message.author}! Kamu naik ke level **${db.levels[userId].level}**!`,
        0xffd700
      );

      message.channel.send({ embeds: [levelUpEmbed] });
    }

    // Set cooldown
    cooldowns.set(userId, Date.now() + config.leveling.xpCooldown);
    setTimeout(() => cooldowns.delete(userId), config.leveling.xpCooldown);

    saveDatabase();
  },
};
