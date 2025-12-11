const { handleError } = require("../handlers/errorHandler");

module.exports = {
  name: "interactionCreate",
  async execute(interaction, client) {
    if (interaction.isCommand()) {
      const command = client.commands.get(interaction.commandName);
      if (!command) return;

      try {
        await command.execute(interaction, client);
      } catch (error) {
        handleError(error, interaction);
      }
    }

    if (interaction.isButton()) {
      try {
        if (interaction.customId === "create_ticket") {
          const {
            createTicketChannel,
          } = require("../commands/community/ticket");
          await createTicketChannel(interaction);
        } else if (interaction.customId === "close_ticket") {
          const { closeTicket } = require("../commands/community/ticket");
          await closeTicket(interaction);
        }
      } catch (error) {
        handleError(error, interaction);
      }
    }
  },
};
