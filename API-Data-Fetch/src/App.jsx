import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  // State variables
  const [recipes, setRecipes] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch recipes on component mount
  useEffect(() => {
    fetchRecipes();
  }, []);

  // API fetch function
  const fetchRecipes = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await fetch("https://dummyjson.com/recipes");

      if (!response.ok) {
        throw new Error("API Error");
      }

      const data = await response.json();

      setRecipes(data.recipes);
      setFilteredRecipes(data.recipes);
    } catch (err) {
      setError("Failed to load recipes. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Search handler
  const handleSearch = (event) => {
    const value = event.target.value;
    setSearchText(value);

    const filtered = recipes.filter((recipe) =>
      recipe.name.toLowerCase().includes(value.toLowerCase())
    );

    setFilteredRecipes(filtered);
  };

  return (
    <div className="container">
      <h2>Recipes List</h2>

      <input
        type="text"
        placeholder="Search recipes..."
        value={searchText}
        onChange={handleSearch}
      />

      {loading && <p>Loading recipes...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <div className="recipe-grid">
          {filteredRecipes.length > 0 ? (
            filteredRecipes.map((recipe) => (
              <div key={recipe.id} className="recipe-card">\
                <img src={recipe.image} alt={recipe.name} />
                <h3>{recipe.name}</h3>
                <p><strong>Cuisine:</strong> {recipe.cuisine}</p>
                <p><strong>Difficulty:</strong> {recipe.difficulty}</p>
                <p><strong>Rating:</strong> ⭐ {recipe.rating}</p>
              </div>
            ))
          ) : (
            <p>No recipes found</p>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
