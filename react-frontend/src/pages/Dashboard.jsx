
import { Link } from "react-router";
import Card from "../components/Card";
import RecipeCard from "../components/RecipeCard";
import recipes from "../data/recipes.json";

export default function Dashboard() {
const featuredRecipes = recipes.slice(0, 3);

return (
<section className="dashboard-page">
<div className="page-heading">
<span className="hero-label">
YOUR PERSONAL CULINARY SPACE
</span>

<h1>Welcome to Your Sazón &amp; Salud Dashboard</h1>

<p>
Find inspiration for your next meal and
explore flavors that bring culture,
creativity, and wellness together.
</p>
</div>

<div className="dashboard-grid">
<Card className="stat-card">
<h3>Available Recipes</h3>
<strong>{recipes.length}</strong>
<p>Discover something new today.</p>
</Card>

<Card className="stat-card">
<h3>Recipe Categories</h3>
<strong>
{new Set(
recipes.map((recipe) => recipe.category)
).size}
</strong>
<p>Explore a variety of flavors.</p>
</Card>

<Card className="stat-card">
<h3>Culinary Inspiration</h3>
<p>
Bring new traditions and fresh ideas
into your everyday cooking.
</p>

<Link to="/recipes" className="primary-button">
Browse Collection
</Link>
</Card>
</div>

<section className="featured-section">
<h2>Featured Recipes</h2>

<div className="recipe-grid">
{featuredRecipes.map((recipe) => (
<RecipeCard
key={recipe.id}
recipe={recipe}
/>
))}
</div>
</section>
</section>
);
}