const form = document.querySelector("form");
const searchInput = document.getElementById("search-input");
const resultsGrid = document.getElementById("results-grid");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const keyword = searchInput.value.trim();
  if (keyword) {
    searchRecipes(keyword);
  }
});

async function searchRecipes(keyword) {
  const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${keyword}`;

  resultsGrid.innerHTML = "<p>Searching for recipes...</p>";

  try {
    const response = await fetch(url);
    const data = await response.json();
    displayRecipes(data.meals);
  } catch (error) {
    console.error("เกิดข้อผิดพลาดในการดึงข้อมูล:", error);
    resultsGrid.innerHTML = "<p>An error occurred. Please try again later.</p>";
  }
}

function displayRecipes(meals) {
  resultsGrid.innerHTML = "";

  if (!meals) {
    resultsGrid.innerHTML = "<p>No recipes found.</p>";
    return;
  }

  meals.forEach(meal => {
    const mealCard = document.createElement("div");
    mealCard.classList.add("meal-card");

    mealCard.innerHTML = `
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
      <h3>${meal.strMeal}</h3>
    `;

    resultsGrid.appendChild(mealCard);
  });
}

// Global variables สำหรับ DOM elements
let mealDetailsSection = null;
let resultsContainer = null;

// Function เพื่อ initialize DOM elements
function initializeDOMElements() {
    mealDetailsSection = document.getElementById('meal-details-section');
    resultsContainer = document.getElementById('results-container');
    
    // Test ว่า elements ถูกเลือกมาได้หรือไม่
    console.log('Meal details section:', mealDetailsSection);
    console.log('Results container:', resultsContainer);
}

// Function สำหรับแสดงหน้ารายละเอียด
function showMealDetailsPage() {
    if (resultsContainer) resultsContainer.style.display = 'none';
    if (mealDetailsSection) mealDetailsSection.classList.remove('hidden');
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Function สำหรับแสดงหน้าค้นหา
function showSearchPage() {
    if (mealDetailsSection) mealDetailsSection.classList.add('hidden');
    if (resultsContainer) resultsContainer.style.display = 'block';
}

// เรียกใช้ initialize เมื่อ DOM โหลดเสร็จ
document.addEventListener('DOMContentLoaded', initializeDOMElements);
