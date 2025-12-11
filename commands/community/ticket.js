const {
  SlashCommandBuilder,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  PermissionFlagsBits,
  ChannelType,
} = require("discord.js");
const config = require("../../config.json");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("ticket")
    .setDescription("Setup sistem ticket")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),

  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setTitle("🎫 Sistem Ticket Support")
      .setDescription(
        "Klik tombol di bawah untuk membuat ticket baru!\n\nTicket akan dibuat secara otomatis dan hanya bisa dilihat oleh kamu dan staff."
      )
      .setColor(0x5865f2)
      .setTimestamp();

    const button = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId("create_ticket")
        .setLabel("📩 Buat Ticket")
        .setStyle(ButtonStyle.Primary)
    );

    await interaction.reply({
      embeds: [embed],
      components: [button],
    });
  },

  async createTicketChannel(interaction) {
    const guild = interaction.guild;
    const user = interaction.user;

    // Check if user already has a ticket
    const existingTicket = guild.channels.cache.find(
      (ch) => ch.name === `ticket-${user.username.toLowerCase()}`
    );

    if (existingTicket) {
      return interaction.reply({
        content: `❌ Kamu sudah memiliki ticket aktif di ${existingTicket}!`,
        ephemeral: true,
      });
    }

    await interaction.deferReply({ ephemeral: true });

    // Find or create ticket category
    let category = guild.channels.cache.find(
      (ch) =>
        ch.name === config.ticketCategoryName &&
        ch.type === ChannelType.GuildCategory
    );

    if (!category) {
      category = await guild.channels.create({
        name: config.ticketCategoryName,
        type: ChannelType.GuildCategory,
      });
    }

    // Create ticket channel
    const ticketChannel = await guild.channels.create({
      name: `ticket-${user.username}`,
      type: ChannelType.GuildText,
      parent: category.id,
      permissionOverwrites: [
        {
          id: guild.id,
          deny: [PermissionFlagsBits.ViewChannel],
        },
        {
          id: user.id,
          allow: [
            PermissionFlagsBits.ViewChannel,
            PermissionFlagsBits.SendMessages,
          ],
        },
      ],
    });

    const embed = new EmbedBuilder()
      .setTitle("🎫 Ticket Dibuat")
      .setDescription(
        `Hai ${user}!\n\nTerima kasih telah membuat ticket. Staff kami akan segera membantu kamu.\n\nJelaskan masalah atau pertanyaan kamu di sini.`
      )
      .setColor(0x00ff00)
      .setTimestamp();

    const closeButton = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId("close_ticket")
        .setLabel("🔒 Tutup Ticket")
        .setStyle(ButtonStyle.Danger)
    );

    await ticketChannel.send({
      content: `${user}`,
      embeds: [embed],
      components: [closeButton],
    });

    await interaction.editReply({
      content: `✅ Ticket berhasil dibuat! ${ticketChannel}`,
    });
  },

  async closeTicket(interaction) {
    const channel = interaction.channel;

    if (!channel.name.startsWith("ticket-")) {
      return interaction.reply({
        content: "❌ Ini bukan channel ticket!",
        ephemeral: true,
      });
    }

    await interaction.reply("🔒 Menutup ticket dalam 5 detik...");

    setTimeout(async () => {
      await channel.delete();
    }, 5000);
  },
};
