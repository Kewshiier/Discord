const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const { successEmbed, errorEmbed } = require("../../utils/embeds");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("timeout")
    .setDescription("Memberikan timeout kepada user")
    .addUserOption((option) =>
      option
        .setName("user")
        .setDescription("User yang akan di-timeout")
        .setRequired(true)
    )
    .addIntegerOption((option) =>
      option
        .setName("duration")
        .setDescription("Durasi timeout dalam menit")
        .setRequired(true)
        .setMinValue(1)
        .setMaxValue(40320)
    )
    .addStringOption((option) =>
      option.setName("reason").setDescription("Alasan timeout")
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  async execute(interaction) {
    const user = interaction.options.getUser("user");
    const duration = interaction.options.getInteger("duration");
    const reason =
      interaction.options.getString("reason") || "Tidak ada alasan";
    const member = await interaction.guild.members.fetch(user.id);

    const timeoutDuration = duration * 60 * 1000;

    try {
      await member.timeout(timeoutDuration, reason);

      await interaction.reply({
        embeds: [
          successEmbed(
            "Timeout Diberikan",
            `${user} telah di-timeout selama **${duration} menit**\n**Alasan:** ${reason}`
          ),
        ],
      });
    } catch (error) {
      await interaction.reply({
        embeds: [errorEmbed("Error", "Tidak bisa memberikan timeout!")],
        ephemeral: true,
      });
    }
  },
};
