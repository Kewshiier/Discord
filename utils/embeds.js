const { EmbedBuilder } = require("discord.js");
const config = require("../config.json");

module.exports = {
  createEmbed: (title, description, color = config.colors.info) => {
    return new EmbedBuilder()
      .setTitle(title)
      .setDescription(description)
      .setColor(color)
      .setTimestamp();
  },

  successEmbed: (title, description) => {
    return new EmbedBuilder()
      .setTitle(`✅ ${title}`)
      .setDescription(description)
      .setColor(config.colors.success)
      .setTimestamp();
  },

  errorEmbed: (title, description) => {
    return new EmbedBuilder()
      .setTitle(`❌ ${title}`)
      .setDescription(description)
      .setColor(config.colors.error)
      .setTimestamp();
  },

  warningEmbed: (title, description) => {
    return new EmbedBuilder()
      .setTitle(`⚠️ ${title}`)
      .setDescription(description)
      .setColor(config.colors.warning)
      .setTimestamp();
  },
};
