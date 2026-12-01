
import { Link } from "react-router";
import Card from "../components/Card";

export default function NotFound() {
return (
<section className="not-found-page">
<Card className="not-found-card">
<span className="error-code">404</span>

<h1>A Little Lost in the Kitchen?</h1>

<p>
The page you are looking for may have
moved or is no longer available.
</p>

<p>
There are still plenty of delicious
discoveries waiting for you on FlavorFeed.
</p>

<div className="hero-buttons">
<Link to="/" className="primary-button">
Return Home
</Link>

<Link to="/recipes" className="secondary-button">
Explore Recipes
</Link>
</div>
</Card>
</section>
);
}