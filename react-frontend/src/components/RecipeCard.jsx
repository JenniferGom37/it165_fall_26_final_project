
import { Link } from "react-router";
import Card from "./Card";

export default function RecipeCard({ recipe }) {
return (
<Card className="recipe-card">
<span className="recipe-category">
{recipe.category}
</span>

<h3>{recipe.name}</h3>

<p className="recipe-time">
Preparation time: {recipe.time}
</p>

<p>{recipe.description}</p>

<Link
to={`/recipes/${recipe.id}`}
className="primary-button"
>
View Recipe
</Link>
</Card>
);
}