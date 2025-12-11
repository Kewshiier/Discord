const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const { successEmbed, errorEmbed } = require("../../utils/embeds");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("kick")
    .setDescription("Kick user dari server")
    .addUserOption((option) =>
      option
        .setName("user")
        .setDescription("User yang akan dikick")
        .setRequired(true)
    )
    .addStringOption((option) =>
      option.setName("reason").setDescription("Alasan kick")
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),

  async execute(interaction) {
    const user = interaction.options.getUser("user");
    const reason =
      interaction.options.getString("reason") || "Tidak ada alasan";
    const member = await interaction.guild.members.fetch(user.id);

    if (!member.kickable) {
      return interaction.reply({
        embeds: [errorEmbed("Error", "Tidak bisa kick user ini!")],
        ephemeral: true,
      });
    }

    try {
      await user.send({
        embeds: [
          errorEmbed(
            "Kamu Telah Dikick",
            `**Server:** ${interaction.guild.name}\n**Alasan:** ${reason}`
          ),
        ],
      });
    } catch (error) {
      console.log("Tidak bisa mengirim DM");
    }

    await member.kick(reason);

    await interaction.reply({
      embeds: [
        successEmbed(
          "User Dikick",
          `${user.tag} telah dikick dari server!\n**Alasan:** ${reason}`
        ),
      ],
    });
  },
};
