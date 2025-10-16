const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware pour parser le JSON
app.use(express.json());

// Route de base
app.get("/", (req, res) => {
  res.json({
    message: "Bienvenue sur l'API Express",
    endpoints: {
      items: "/api/items",
    },
  });
});

// Route GET pour récupérer tous les articles
app.get("/api/items", (req, res) => {
  try {
    const dataPath = path.join(__dirname, "data.json");
    const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    res.json(data.items);
  } catch (error) {
    res.status(500).json({ error: "Erreur lors de la lecture des données" });
  }
});

// Route GET pour récupérer un article par ID
app.get("/api/items/:id", (req, res) => {
  try {
    const dataPath = path.join(__dirname, "data.json");
    const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    const item = data.items.find((i) => i.id === parseInt(req.params.id));

    if (item) {
      res.json(item);
    } else {
      res.status(404).json({ error: "Article non trouvé" });
    }
  } catch (error) {
    res.status(500).json({ error: "Erreur lors de la lecture des données" });
  }
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
  console.log(`Accédez à l'API sur http://localhost:${PORT}`);
});
