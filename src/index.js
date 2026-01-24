const fs = require("node:fs");
const path = require("node:path");
const { Client, Collection, Events, GatewayIntentBits } = require("discord.js");
const { token } = require("../config.json");

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once(Events.ClientReady, (readyClient) => {
    console.log(`Ready! ${readyClient.user.tag}`);
});

client.login(token);

client.commands = new Collection();
const utilityFolder = path.join(__dirname, "commands/utility")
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

client.on(Events.InteractionCreate, async interaction => {
    if (!interaction.isChatInputCommand()) return;
    const command = client.commands.get(interaction.commandName);

    if (!command) {
        console.error(`No command found for ${interaction.commandName}`);
        return;
    }

    try {
        await command.execute(interaction);
    } catch (e) {
        console.error(e);
        // TODO: Add error handling for replied or deferred interactions
    }
});