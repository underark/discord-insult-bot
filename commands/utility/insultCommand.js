const getInsult = require("../insult.js");
const { SlashCommandBuilder } = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder().setName('insult').setDescription('Puts a random insult in the chat'),
    async execute(interaction) {
        const insult = await getInsult();
        await interaction.reply(insult);
    },
}