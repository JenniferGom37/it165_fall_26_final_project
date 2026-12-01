
import { Link, useParams } from "react-router";
import Card from "../components/Card";
import recipes from "../data/recipes.json";

export default function RecipeDetails() {
const { id } = useParams();

const recipe = recipes.find(
(item) => String(item.id) === id
);

if (!recipe) {
return (
<section className="recipe-details">
<h1>Recipe Not Found</h1>

<p>
The recipe you are looking for is unavailable.
</p>

<Link to="/recipes" className="primary-button">
Browse Recipes
</Link>
</section>
);
}

return (
<section className="recipe-details">
<Link to="/recipes" className="back-link">
Back to Recipe Collection
</Link>

<div className="page-heading">
<span className="recipe-category">
{recipe.category}
</span>

<h1>{recipe.name}</h1>

<p>{recipe.description}</p>

<p>
Preparation time: {recipe.time}
</p>
</div>

<div className="details-grid">
<Card className="ingredients-card">
<h2>What You Will Need</h2>

<ul>
{recipe.ingredients.map((ingredient) => (
<li key={ingredient}>
{ingredient}
</li>
))}
</ul>
</Card>

<Card className="instructions-card">
<h2>From Kitchen to Table</h2>

<p>{recipe.instructions}</p>
</Card>
</div>
</section>
);
}