const { Client, Events, GatewayIntentBits } = require("discord.js");
const { token } = require("../config.json");

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once(Events.ClientReady, (readyClient) => {
    console.log(`Ready! ${readyClient.user.tag}`);
});

client.login(token);
getInsult();

async function getInsult() {
    const response = await fetch(`https://evilinsult.com/generate_insult.php?lang=en&type=json`);
    const obj = await response.json();
    const insult = extractInsult(obj);
    console.log(insult);
}

function extractInsult(object) {
    return {
        insult: object.insult,
    }
}