
import { NavLink } from "react-router";

export default function Navbar() {
return (
<nav className="navbar">
<NavLink to="/" className="brand">
Sazón & Salud
</NavLink>

<div className="nav-links">
<NavLink to="/" end>
Home
</NavLink>

<NavLink to="/recipes">
Recipes
</NavLink>

<NavLink to="/dashboard">
Dashboard
</NavLink>

<NavLink to="/login">
Login
</NavLink>
</div>
</nav>
);
}