
export default function Footer() {
return (
<footer className="site-footer">
<div className="footer-content">
<h3>Sazón &amp; Salud</h3>

<p>
Connecting cultures, sharing recipes,
and inspiring healthier lifestyles.
</p>

<p className="footer-copyright">
&copy; {new Date().getFullYear()} Sazón &amp; Salud.
All rights reserved.
</p>

<small>
IT165 | Full-Stack Web Application Development
</small>
</div>
</footer>
);
}