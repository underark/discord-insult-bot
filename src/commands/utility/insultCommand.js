const { SlashCommandBuilder } = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder().setName('insult').setDescription('Puts a random insult in the chat'),
    async execute(interaction) {
        const insult = await getInsult();
        await interaction.reply(insult);
    },
}

async function getInsult() {
    const response = await fetch(`https://evilinsult.com/generate_insult.php?lang=en&type=json`);
    const obj = await response.json();
    const insult = extractInsult(obj);
    return insult;
}

function extractInsult(object) {
    return object.insult;
}