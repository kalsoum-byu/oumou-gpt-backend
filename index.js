const express = require("express");
require("dotenv").config();

const app = express();
app.use(express.json());

app.post("/ask", (req, res) => {
  const { message } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Message manquant" });
  }

  const fakeReply = `Voici une réponse simulée à ta question : "${message}"`;
  res.json({ reply: fakeReply });
});

app.listen(3000, () => {
  console.log("Serveur simulé démarré sur http://localhost:3000");
});
