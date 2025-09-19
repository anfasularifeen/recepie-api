const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const dataFile = path.join(__dirname, "data", "recipes.json");

// Middleware
app.use(cors());
app.use(express.json());

// Helper functions
function readRecipes() {
  try {
    const data = fs.readFileSync(dataFile, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

function writeRecipes(recipes) {
  fs.writeFileSync(dataFile, JSON.stringify(recipes, null, 2));
}

// POST /api/recipes → Add a new recipe
app.post("/api/recipes", (req, res) => {
  const { title, ingredients, instructions, cookTime, difficulty } = req.body;

  // Validation
  if (!title || !ingredients || !instructions) {
    return res.status(400).json({ error: "Title, ingredients, and instructions are required." });
  }

  const newRecipe = {
    id: Date.now(), // unique ID
    title,
    ingredients,
    instructions,
    cookTime: cookTime || null,
    difficulty: difficulty || "medium", // default to medium
  };

  const recipes = readRecipes();
  recipes.push(newRecipe);
  writeRecipes(recipes);

  res.status(201).json(newRecipe);
});

// GET /api/recipes → Get all recipes
app.get("/api/recipes", (req, res) => {
  const recipes = readRecipes();
  res.json(recipes);
});

// Start the server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
