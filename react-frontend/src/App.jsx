
import { Routes, Route } from "react-router";

import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Recipes from "./pages/Recipes";
import RecipeDetails from "./pages/RecipeDetails";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";

import "./App.css";

export default function App() {
return (
<Routes>
<Route element={<Layout />}>

<Route index element={<Landing />} />

<Route
path="recipes"
element={<Recipes />}
/>

<Route
path="recipes/:id"
element={<RecipeDetails />}
/>

<Route
path="login"
element={<Login />}
/>

<Route
path="dashboard"
element={<Dashboard />}
/>

<Route
path="*"
element={<NotFound />}
/>

</Route>
</Routes>
);
}