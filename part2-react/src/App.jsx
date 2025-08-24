import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import MealCard from './components/MealCard';

function App() {
  const [meals, setMeals] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!searchTerm) return;

    const fetchMeals = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`);
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        setMeals(data.meals || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMeals();
  }, [searchTerm]);

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  return (
    <div className="container">
      <header>
        <h1>🍳 Recipe Finder (React)</h1>
        {/* Render SearchBar และส่ง props */}
        <SearchBar onSearch={handleSearch} />
      </header>

      <main>
        <div className="results-grid">
          {/* 1️⃣ กำลังโหลด */}
          {isLoading && <p>Loading...</p>}

          {/* 2️⃣ มี error */}
          {error && <p className="error">{error}</p>}

          {/* 3️⃣ มีผลลัพธ์ */}
          {!isLoading && !error && meals.length > 0 && (
            meals.map((meal) => <MealCard key={meal.idMeal} meal={meal} />)
          )}

          {/* 4️⃣ ไม่มีผลลัพธ์หลังค้นหา */}
          {!isLoading && !error && meals.length === 0 && searchTerm && (
            <p>No recipes found.</p>
          )}
        </div>
      </main>

    </div>
  );
}

export default App;
