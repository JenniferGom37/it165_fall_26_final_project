
import { useState } from "react";
import { useNavigate } from "react-router";
import Card from "../components/Card";

export default function Login() {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [error, setError] = useState("");

const navigate = useNavigate();

function handleLogin(event) {
event.preventDefault();
setError("");

const cleanEmail = email.trim().toLowerCase();
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!cleanEmail || !password) {
setError("Please complete both fields.");
return;
}

if (!emailPattern.test(cleanEmail)) {
setError("Please enter a valid email address.");
return;
}

if (password.length < 8) {
setError("Password must contain at least 8 characters.");
return;
}

if (
cleanEmail === "demo@flavorfeed.com" &&
password === "Flavor2026!"
) {
navigate("/dashboard");
} else {
setError("Incorrect email or password. Please try again.");
}
}

return (
<section className="login-page">
<Card className="login-card">
<span className="hero-label">
YOUR CULINARY JOURNEY
</span>

<h1>Welcome to Your Sazón &amp; Salud Dashboard</h1>

<p>
Log in to explore your personal culinary space.
</p>

<form onSubmit={handleLogin} noValidate>
<div className="form-group">
<label htmlFor="email">
Email Address
</label>

<input
type="email"
id="email"
value={email}
onChange={(event) =>
setEmail(event.target.value)
}
placeholder="Enter your email"
autoComplete="email"
required
/>
</div>

<div className="form-group">
<label htmlFor="password">
Password
</label>

<input
type="password"
id="password"
value={password}
onChange={(event) =>
setPassword(event.target.value)
}
placeholder="Enter your password"
autoComplete="current-password"
minLength={8}
required
/>
</div>

{error && (
<p className="error-message" role="alert">
{error}
</p>
)}

<button
type="submit"
className="primary-button login-button"
>
Log In
</button>
</form>

<div className="demo-credentials">
<h3>Demonstration Account</h3>
<p>Email: demo@flavorfeed.com</p>
<p>Password: Flavor2026!</p>
</div>
</Card>
</section>
);
}