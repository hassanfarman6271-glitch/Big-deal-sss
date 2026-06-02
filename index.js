const express = require("express");

const {
Client,
GatewayIntentBits,
REST,
Routes,
SlashCommandBuilder
} = require("discord.js");

// ===============================
// EXPRESS SERVER
// ===============================

const app = express();

app.get("/", (req, res) => {
res.send("Bot Running");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
console.log("🌐 Server running on port ${PORT}");
});

// ===============================
// CLIENT
// ===============================

const client = new Client({
intents: [
GatewayIntentBits.Guilds
]
});

// ===============================
// READY EVENT
// ===============================

client.once("clientReady", async () => {

console.log("🔥 Logged in as ${client.user.tag}");

// ===============================
// SLASH COMMANDS
// ===============================

const commands = [

new SlashCommandBuilder()
  .setName("ping")
  .setDescription("Replies with Pong!"),

new SlashCommandBuilder()
  .setName("help")
  .setDescription("Shows help menu")

].map(command => command.toJSON());

const rest = new REST({ version: "10" })
.setToken(process.env.TOKEN);

try {

console.log("🔄 Registering slash commands...");

await rest.put(
  Routes.applicationCommands(client.user.id),
  { body: commands }
);

console.log("✅ Slash commands registered!");

} catch (error) {

console.log(error);

}
});

// ===============================
// INTERACTIONS
// ===============================

client.on("interactionCreate", async interaction => {

if (!interaction.isChatInputCommand()) return;

try {

// PING
if (interaction.commandName === "ping") {

  await interaction.reply("🏓 Pong!");
}

// HELP
if (interaction.commandName === "help") {

  await interaction.reply(`

📌 Commands:
/ping
/help
`);
}

} catch (error) {

console.log(error);

if (!interaction.replied) {

  await interaction.reply({
    content: "❌ Command error",
    ephemeral: true
  });
}

}
});

// ===============================
// LOGIN
// ===============================

client.login(process.env.TOKEN);
