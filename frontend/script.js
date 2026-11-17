const API_URL = "http://localhost:3000/api/recipes";

async function loadRecipes() {
const container = document.getElementById("recipe-container");

if (!container) {
console.error("Recipe container not found.");
return;
}

container.textContent = "Loading recipes...";

try {
const response = await fetch(API_URL);

if (!response.ok) {
throw new Error("Unable to load recipes.");
}

const recipes = await response.json();
container.innerHTML = "";

recipes.forEach((recipe) => {
const card = document.createElement("div");
card.className = "recipe-card";

const title = document.createElement("h3");
title.textContent = recipe.name;

const ingredients = document.createElement("p");
ingredients.textContent =
"Ingredients: " + recipe.ingredients.join(", ");

const calories = document.createElement("p");
calories.textContent = "Calories: " + recipe.calories;

card.append(title, ingredients, calories);
container.appendChild(card);
});
} catch (error) {
console.error(error);
container.textContent = "Unable to load recipes.";
}
}

document.addEventListener("DOMContentLoaded", loadRecipes);