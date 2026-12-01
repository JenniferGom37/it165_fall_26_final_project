
export default function SearchBar({ searchTerm, onSearch }) {
return (
<div className="search-container">
<label htmlFor="recipeSearch">
Find Your Next Favorite Recipe
</label>

<input
type="search"
id="recipeSearch"
className="search-input"
placeholder="Search by recipe or category..."
value={searchTerm}
onChange={(event) => onSearch(event.target.value)}
/>
</div>
);
}