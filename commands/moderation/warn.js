const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const { getDatabase, saveDatabase } = require("../../utils/database");
const { successEmbed, errorEmbed } = require("../../utils/embeds");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("warn")
    .setDescription("Memberikan peringatan kepada user")
    .addUserOption((option) =>
      option
        .setName("user")
        .setDescription("User yang akan diwarn")
        .setRequired(true)
    )
    .addStringOption((option) =>
      option.setName("reason").setDescription("Alasan warn").setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  async execute(interaction) {
    const user = interaction.options.getUser("user");
    const reason = interaction.options.getString("reason");
    const db = getDatabase();

    if (!db.warnings[user.id]) db.warnings[user.id] = [];

    db.warnings[user.id].push({
      reason,
      date: Date.now(),
      moderator: interaction.user.tag,
    });

    saveDatabase();

    const warnCount = db.warnings[user.id].length;
    const embed = successEmbed(
      "Warning Diberikan",
      `${user} telah diberikan warning!\n\n**Alasan:** ${reason}\n**Total Warning:** ${warnCount}`
    );

    await interaction.reply({ embeds: [embed] });

    // DM user
    try {
      await user.send({
        embeds: [
          errorEmbed(
            "Kamu Mendapat Warning",
            `**Server:** ${interaction.guild.name}\n**Alasan:** ${reason}\n**Total Warning:** ${warnCount}`
          ),
        ],
      });
    } catch (error) {
      console.log("Tidak bisa mengirim DM ke user");
    }
  },
};
