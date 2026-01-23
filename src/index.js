const fs = require("node:fs");
const path = require("node:path");
const { Client, Collection, Events, GatewayIntentBits, MessageFlags } = require("discord.js");
const { token } = require("../config.json");

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once(Events.ClientReady, (readyClient) => {
    console.log(`Ready! ${readyClient.user.tag}`);
});

// client.login(token);

client.commands = new Collection();

const utilityFolder = "../commands/utility";
const utilityFiles = fs.readdirSync(utilityFolder);

utilityFiles.filter(file => file.endsWith(".js")).forEach(file => {
    const filePath = path.join(utilityFolder, file);
    const command = require(filePath);

    if ("data" in command && "execute" in command) {
        client.commands.set(command.data.name, command);
    } else {
        console.log(`Missing 'data' or 'execute' property for command ${filePath}`);
    }
});

console.log(client.commands);