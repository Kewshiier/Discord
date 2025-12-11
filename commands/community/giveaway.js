const {
  SlashCommandBuilder,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} = require("discord.js");
const { getDatabase, saveDatabase } = require("../../utils/database");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("giveaway")
    .setDescription("Membuat giveaway")
    .addStringOption((option) =>
      option
        .setName("prize")
        .setDescription("Hadiah giveaway")
        .setRequired(true)
    )
    .addIntegerOption((option) =>
      option
        .setName("duration")
        .setDescription("Durasi dalam menit")
        .setRequired(true)
    )
    .addIntegerOption((option) =>
      option
        .setName("winners")
        .setDescription("Jumlah pemenang")
        .setRequired(true)
        .setMinValue(1)
    ),

  async execute(interaction) {
    const prize = interaction.options.getString("prize");
    const duration = interaction.options.getInteger("duration");
    const winnerCount = interaction.options.getInteger("winners");

    const endTime = Date.now() + duration * 60 * 1000;

    const embed = new EmbedBuilder()
      .setTitle("🎉 GIVEAWAY 🎉")
      .setDescription(
        `**Hadiah:** ${prize}\n\n**Pemenang:** ${winnerCount} orang\n**Berakhir:** <t:${Math.floor(
          endTime / 1000
        )}:R>`
      )
      .setColor(0xff0000)
      .setTimestamp(endTime)
      .setFooter({ text: "Klik tombol untuk ikut!" });

    const button = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId(`giveaway_${interaction.id}`)
        .setLabel("🎉 Ikut Giveaway")
        .setStyle(ButtonStyle.Primary)
    );

    await interaction.reply({
      content: "🎊 **GIVEAWAY START!** 🎊",
      embeds: [embed],
      components: [button],
    });

    const message = await interaction.fetchReply();

    const db = getDatabase();
    db.giveaways[message.id] = {
      prize,
      endTime,
      winnerCount,
      participants: [],
      ended: false,
      messageId: message.id,
      channelId: interaction.channel.id,
    };
    saveDatabase();

    // End giveaway after duration
    setTimeout(async () => {
      await endGiveaway(interaction.client, message.id);
    }, duration * 60 * 1000);
  },
};

async function endGiveaway(client, messageId) {
  const db = getDatabase();
  const giveaway = db.giveaways[messageId];

  if (!giveaway || giveaway.ended) return;

  const channel = await client.channels.fetch(giveaway.channelId);
  const message = await channel.messages.fetch(messageId);

  if (giveaway.participants.length === 0) {
    await message.reply("❌ Tidak ada yang ikut giveaway!");
    giveaway.ended = true;
    saveDatabase();
    return;
  }

  const winners = [];
  const participants = [...giveaway.participants];

  for (
    let i = 0;
    i < Math.min(giveaway.winnerCount, participants.length);
    i++
  ) {
    const randomIndex = Math.floor(Math.random() * participants.length);
    winners.push(participants[randomIndex]);
    participants.splice(randomIndex, 1);
  }

  const winnerMentions = winners.map((id) => `<@${id}>`).join(", ");

  const embed = new EmbedBuilder()
    .setTitle("🎉 GIVEAWAY SELESAI 🎉")
    .setDescription(
      `**Hadiah:** ${giveaway.prize}\n\n**Pemenang:**\n${winnerMentions}`
    )
    .setColor(0x00ff00)
    .setTimestamp();

  await message.reply({
    content: `🎊 Selamat kepada ${winnerMentions}!`,
    embeds: [embed],
  });

  giveaway.ended = true;
  giveaway.winners = winners;
  saveDatabase();
}
