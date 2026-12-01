
import { useState, useEffect } from "react";
import RecipeCard from "../components/RecipeCard";
import SearchBar from "../components/SearchBar";

export default function Recipes() {
const [recipes, setRecipes] = useState([]);
const [searchTerm, setSearchTerm] = useState("");
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

useEffect(() => {
import("../data/recipes.json")
.then((data) => {
setRecipes(data.default);
})
.catch(() => {
setError("Unable to load recipes.");
})
.finally(() => {
setLoading(false);
});
}, []);

const filteredRecipes = recipes.filter((recipe) => {
const search = searchTerm.trim().toLowerCase();

return (
recipe.name.toLowerCase().includes(search) ||
recipe.category.toLowerCase().includes(search)
);
});

return (
<section className="recipes-page">
<div className="page-heading">
<h1>Explore Our Culinary Collection</h1>

<p>
From traditional Caribbean favorites to
nourishing everyday meals, discover
something delicious for every occasion.
</p>
</div>

<SearchBar
searchTerm={searchTerm}
onSearch={setSearchTerm}
/>

{loading && <p>Loading recipes...</p>}

{error && <p role="alert">{error}</p>}

{!loading && !error && (
<>
<p className="recipe-count">
{filteredRecipes.length} recipes found
</p>

<div className="recipe-grid">
{filteredRecipes.map((recipe) => (
<RecipeCard
key={recipe.id}
recipe={recipe}
/>
))}
</div>

{filteredRecipes.length === 0 && (
<p className="empty-message">
No matching recipes. Try another search.
</p>
)}
</>
)}
</section>
);
}