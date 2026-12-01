
export default function Footer() {
return (
<footer className="site-footer">
<div className="footer-content">
<h3>FlavorFeed</h3>

<p>
Connecting cultures, sharing recipes,
and inspiring healthier lifestyles.
</p>

<p className="footer-copyright">
&copy; {new Date().getFullYear()} FlavorFeed.
All rights reserved.
</p>

<small>
IT165 | Full-Stack Web Application Development
</small>
</div>
</footer>
);
}