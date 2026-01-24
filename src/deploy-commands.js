const { REST, Routes } = require("discord.js");
const { clientId, guildId, token } = require("../config.json");
const fs = require("node:fs");
const path = require("node:path");

const commands = [];
const utilityFolder = path.join(__dirname, "commands/utility")
const utilityFiles = fs.readdirSync(utilityFolder);

utilityFiles.filter(file => file.endsWith(".js")).forEach(file => {
    const filePath = path.join(utilityFolder, file);
    const command = require(filePath);

    if ("data" in command && "execute" in command) {
        commands.push(command.data.toJSON());
    } else {
        console.log(`Missing 'data' or 'execute' property for command ${filePath}`);
    }
});

const rest = new REST().setToken(token);

(async () => {
    try {
        // wtf does this do
        const data = await rest.put(Routes.applicationGuildCommands(clientId, guildId), { body: commands });
    } catch (e) {
        console.log(e);
    }
})();