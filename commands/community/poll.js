const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const { createEmbed } = require("../../utils/embeds");

const reactions = ["1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣", "6️⃣", "7️⃣", "8️⃣", "9️⃣", "🔟"];

module.exports = {
  data: new SlashCommandBuilder()
    .setName("poll")
    .setDescription("Membuat polling")
    .addStringOption((option) =>
      option
        .setName("question")
        .setDescription("Pertanyaan poll")
        .setRequired(true)
    )
    .addStringOption((option) =>
      option
        .setName("options")
        .setDescription("Opsi (pisahkan dengan |)")
        .setRequired(true)
    ),

  async execute(interaction) {
    const question = interaction.options.getString("question");
    const options = interaction.options
      .getString("options")
      .split("|")
      .map((opt) => opt.trim());

    if (options.length < 2) {
      return interaction.reply({
        content: "❌ Minimal 2 opsi diperlukan!",
        ephemeral: true,
      });
    }

    if (options.length > 10) {
      return interaction.reply({
        content: "❌ Maksimal 10 opsi!",
        ephemeral: true,
      });
    }

    const description = options
      .map((opt, i) => `${reactions[i]} ${opt}`)
      .join("\n\n");

    const pollEmbed = new EmbedBuilder()
      .setTitle(`📊 ${question}`)
      .setDescription(description)
      .setColor(0x5865f2)
      .setFooter({ text: `Poll oleh ${interaction.user.tag}` })
      .setTimestamp();

    await interaction.reply({ embeds: [pollEmbed] });

    const message = await interaction.fetchReply();

    for (let i = 0; i < options.length; i++) {
      await message.react(reactions[i]);
    }
  },
};
