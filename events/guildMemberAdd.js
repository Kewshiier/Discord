const { EmbedBuilder } = require("discord.js");
const config = require("../config.json");

module.exports = {
  name: "guildMemberAdd",
  async execute(member) {
    const channel = member.guild.channels.cache.find(
      (ch) => ch.name === config.welcomeChannelName
    );
    if (!channel) return;

    const welcomeEmbed = new EmbedBuilder()
      .setTitle("🎉 Selamat Datang!")
      .setDescription(
        `Hai ${member}! Selamat datang di **${member.guild.name}**!\n\nKamu adalah member ke-**${member.guild.memberCount}**\n\nJangan lupa baca rules dan have fun!`
      )
      .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
      .setColor(config.colors.success)
      .setTimestamp();

    channel.send({ embeds: [welcomeEmbed] });
  },
};
