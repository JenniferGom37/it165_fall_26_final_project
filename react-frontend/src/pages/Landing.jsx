
import { Link } from "react-router";
import Card from "../components/Card";

const features = [
{
id: "culture",
title: "Discover Cultural Flavors",
description: "Explore traditional Caribbean dishes and recipes inspired by different cultures."
},
{
id: "wellness",
title: "Everyday Wellness",
description: "Discover balanced meal ideas, gluten-free options, and refreshing beverages."
},
{
id: "collection",
title: "Your Culinary Collection",
description: "Browse ingredients, preparation times, and cooking instructions in one convenient place."
}
];

export default function Landing() {
return (
<>
<section className="hero-section">
<div className="hero-content">
<span className="hero-label">
CULTURE. WELLNESS. CONNECTION.
</span>

<h1>Authentic Caribbean Flavor, Healthier Living</h1>

<p>
Discover healthier Dominican and Puerto Rican recipes
that celebrate our culture, tradition, and love 
for delicious food. 
</p>

<div className="hero-buttons">
<Link to="/recipes" className="primary-button">
Explore Recipes
</Link>

<Link to="/login" className="secondary-button">
Get Started
</Link>
</div>
</div>
</section>

<section className="features-section">
<h2>More Than a Recipe Collection</h2>

<p className="section-description">
Bringing food, culture, and inspiration together.
</p>

<div className="feature-grid">
{features.map((feature) => (
<Card key={feature.id} className="feature-card">
<h3>{feature.title}</h3>
<p>{feature.description}</p>
</Card>
))}
</div>
</section>
</>
);
}