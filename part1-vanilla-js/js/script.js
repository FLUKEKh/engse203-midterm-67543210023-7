// เลือก DOM Elements
const form = document.querySelector("form");
const searchInput = document.getElementById("search-input");
const resultsGrid = document.getElementById("results-grid");

// เพิ่ม Event Listener ให้ฟอร์ม
form.addEventListener("submit", (event) => {
  event.preventDefault(); // กันไม่ให้รีเฟรชหน้า
  const keyword = searchInput.value.trim();
  if (keyword) {
    searchRecipes(keyword);
  }
});

// ฟังก์ชันค้นหาสูตรอาหาร
async function searchRecipes(keyword) {
  const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${keyword}`;

  // แสดงสถานะ Loading
  resultsGrid.innerHTML = "<p>Searching for recipes...</p>";

  try {
    const response = await fetch(url);
    const data = await response.json();
    displayRecipes(data.meals); // ส่งผลลัพธ์ไปให้ฟังก์ชันแสดงผล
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
