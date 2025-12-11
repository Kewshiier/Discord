const {
  SlashCommandBuilder,
  EmbedBuilder,
  PermissionFlagsBits,
} = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("announce")
    .setDescription("Membuat pengumuman")
    .addStringOption((option) =>
      option
        .setName("message")
        .setDescription("Pesan pengumuman")
        .setRequired(true)
    )
    .addChannelOption((option) =>
      option.setName("channel").setDescription("Channel tujuan")
    )
    .addStringOption((option) =>
      option.setName("title").setDescription("Judul pengumuman")
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),

  async execute(interaction) {
    const message = interaction.options.getString("message");
    const channel =
      interaction.options.getChannel("channel") || interaction.channel;
    const title = interaction.options.getString("title") || "📢 PENGUMUMAN";

    const embed = new EmbedBuilder()
      .setTitle(title)
      .setDescription(message)
      .setColor(0x5865f2)
      .setFooter({ text: `Oleh ${interaction.user.tag}` })
      .setTimestamp();

    await channel.send({ content: "@everyone", embeds: [embed] });

    await interaction.reply({
      content: `✅ Pengumuman berhasil dikirim ke ${channel}!`,
      ephemeral: true,
    });
  },
};
