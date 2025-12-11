const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const { successEmbed, errorEmbed } = require("../../utils/embeds");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("ban")
    .setDescription("Ban user dari server")
    .addUserOption((option) =>
      option
        .setName("user")
        .setDescription("User yang akan diban")
        .setRequired(true)
    )
    .addStringOption((option) =>
      option.setName("reason").setDescription("Alasan ban")
    )
    .addIntegerOption((option) =>
      option
        .setName("days")
        .setDescription("Hapus pesan berapa hari terakhir (0-7)")
        .setMinValue(0)
        .setMaxValue(7)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),

  async execute(interaction) {
    const user = interaction.options.getUser("user");
    const reason =
      interaction.options.getString("reason") || "Tidak ada alasan";
    const days = interaction.options.getInteger("days") || 0;

    try {
      await user.send({
        embeds: [
          errorEmbed(
            "Kamu Telah Diban",
            `**Server:** ${interaction.guild.name}\n**Alasan:** ${reason}`
          ),
        ],
      });
    } catch (error) {
      console.log("Tidak bisa mengirim DM");
    }

    await interaction.guild.members.ban(user, {
      deleteMessageDays: days,
      reason,
    });

    await interaction.reply({
      embeds: [
        successEmbed(
          "User Diban",
          `${user.tag} telah diban dari server!\n**Alasan:** ${reason}`
        ),
      ],
    });
  },
};
