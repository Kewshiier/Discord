const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const { successEmbed, errorEmbed } = require("../../utils/embeds");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("clear")
    .setDescription("Menghapus pesan")
    .addIntegerOption((option) =>
      option
        .setName("amount")
        .setDescription("Jumlah pesan yang akan dihapus (1-100)")
        .setRequired(true)
        .setMinValue(1)
        .setMaxValue(100)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),

  async execute(interaction) {
    const amount = interaction.options.getInteger("amount");

    try {
      const deleted = await interaction.channel.bulkDelete(amount, true);

      await interaction.reply({
        embeds: [
          successEmbed(
            "Pesan Dihapus",
            `Berhasil menghapus **${deleted.size}** pesan!`
          ),
        ],
        ephemeral: true,
      });
    } catch (error) {
      await interaction.reply({
        embeds: [errorEmbed("Error", "Tidak bisa menghapus pesan!")],
        ephemeral: true,
      });
    }
  },
};
