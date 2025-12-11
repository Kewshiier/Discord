const { EmbedBuilder } = require("discord.js");
const config = require("../config.json");

module.exports = {
  name: "guildMemberRemove",
  async execute(member) {
    const channel = member.guild.channels.cache.find(
      (ch) => ch.name === config.welcomeChannelName
    );
    if (!channel) return;

    const leaveEmbed = new EmbedBuilder()
      .setTitle("👋 Goodbye")
      .setDescription(
        `**${member.user.tag}** telah meninggalkan server\n\nTotal member: **${member.guild.memberCount}**`
      )
      .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
      .setColor(config.colors.error)
      .setTimestamp();

    channel.send({ embeds: [leaveEmbed] });
  },
};
