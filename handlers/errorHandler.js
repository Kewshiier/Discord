module.exports = {
  handleError: (error, interaction) => {
    console.error("Error:", error);

    const errorMessage = {
      content: "❌ Terjadi kesalahan saat menjalankan perintah!",
      ephemeral: true,
    };

    if (interaction.replied || interaction.deferred) {
      return interaction.followUp(errorMessage);
    } else {
      return interaction.reply(errorMessage);
    }
  },
};
