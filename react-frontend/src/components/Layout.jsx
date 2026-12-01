
import { Outlet } from "react-router";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout() {
return (
<div className="site-layout">
<Navbar />

<main className="main-content">
<Outlet />
</main>

<Footer />
</div>
);
}