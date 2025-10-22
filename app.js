// 🔹 Vi hämtar data från ett öppet API med recept
// API = en plats på internet där man kan få data
fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=")
  .then(response => response.json()) // Gör om svaret till JSON (JavaScript-data)
  .then(data => {
    const meals = data.meals; // Vi sparar alla recept i en lista (array)
    console.log("Alla recept:", meals);

    // 🔹 1. Visa de 5 första recepten i bokstavsordning
    const sortedMeals = meals
      .sort((a, b) => a.strMeal.localeCompare(b.strMeal)) // Sorterar A–Ö
      .slice(0, 5); // Tar bara de 5 första
    console.log("De 5 första i bokstavsordning:");
    sortedMeals.forEach(meal => console.log(meal.strMeal));

    // 🔹 2. Visa alla recept som är i kategorin "Chicken"
    const chickenMeals = meals.filter(
      meal => meal.strCategory.toLowerCase() === "chicken"
    );
    console.log("Alla kycklingrätter:");
    chickenMeals.forEach(meal =>
      console.log(meal.strMeal + " – " + meal.strCategory)
    );

    // 🔹 3. Räkna hur många recept det finns per kategori
    const categoryCount = meals.reduce((acc, meal) => {
      const category = meal.strCategory;
      acc[category] = (acc[category] || 0) + 1; // +1 varje gång vi ser samma kategori
      return acc;
    }, {}); // Börjar med ett tomt objekt {}
    console.log("Antal recept per kategori:");
    console.log(categoryCount);
  })
  .catch(error => console.error("Något gick fel:", error)); // Om något inte funkar
