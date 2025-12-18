let waterCount = 8; // glasses
let sleepHours = 9;
let steps = 10000;

let pantry = ["Tomato", "Potato", "Carrot", "Spinach", "Paneer", "Eggs"];

function generatePlan() {
  const name = document.getElementById('name').value;
  const age = parseInt(document.getElementById('age').value);
  const height = parseFloat(document.getElementById('height').value);
  const weight = parseFloat(document.getElementById('weight').value);
  const gender = document.getElementById('gender').value;
  const health = document.getElementById('health').value;
  const habit = document.getElementById('habit').value;
  const planDiv = document.getElementById('plan');

  if (!name || !age || !height || !weight) {
    alert("Please fill all details!");
    return;
  }

  // Alerts for conditions
  alert(`Remember: 
• Drink ${waterCount} glasses of water daily 💧 
• Sleep ${sleepHours} hours 💤 
• Walk ${steps} steps 🚶‍♂️`);

  // Different plans
  let basePlan = {
    Monday: ["Oats with milk", "Grilled chicken + salad", "Paneer curry + veggies"],
    Tuesday: ["Boiled eggs", "Fish curry + brown rice", "Sprout salad"],
    Wednesday: ["Yogurt with fruits", "Dal + rice", "Tofu stir fry"],
    Thursday: ["Smoothie + nuts", "Grilled tofu + quinoa", "Lentil soup"],
    Friday: ["Egg omelette", "Chicken wrap", "Paneer rice bowl"],
    Saturday: ["Milk + dry fruits", "Fish + veggies", "Curd + sprouts"],
    Sunday: ["Boiled eggs", "Vegetable khichdi", "Milk + almonds"]
  };

  if (health === "bp") {
    basePlan.Monday[1] = "Low-salt dal + brown rice";
    basePlan.Tuesday[2] = "Grilled fish + boiled veggies";
  } else if (health === "sugar") {
    basePlan.Wednesday[0] = "Oats + sugar-free milk";
    basePlan.Friday[2] = "Low-carb paneer curry";
  }

  if (habit === "smoker") {
    alert("⚠️ Please reduce smoking. Eat Vitamin C–rich foods daily!");
    basePlan.Thursday[1] = "Citrus fruit salad + sprouts";
  } else if (habit === "drinker") {
    alert("🚫 Avoid drinking daily! You can drink occasionally.");
    basePlan.Saturday[2] = "Detox smoothie + nuts";
  }

  // Create HTML
  let html = `<h2>Hello ${name}, here's your personalized protein-rich diet plan!</h2>`;
  for (const [day, meals] of Object.entries(basePlan)) {
    html += `
      <div class="day-plan">
        <h3>${day}</h3>
        <p><b>Breakfast:</b> ${meals[0]}</p>
        <p><b>Lunch:</b> ${meals[1]}</p>
        <p><b>Dinner:</b> ${meals[2]}</p>
      </div>`;
  }

  // Pantry display
  html += `<div class="alerts"><h3>🧺 Pantry Items</h3><p>${pantry.join(", ")}</p></div>`;

  planDiv.innerHTML = html;
}

// Decrease water
function drinkWater() {
  if (waterCount > 0) {
    waterCount--;
    alert(`Good! You drank one glass. Remaining: ${waterCount} glasses.`);
  } else {
    alert("You completed your 8 glasses for today! 🎉");
  }
}

// Remove used ingredient
function useIngredient(item) {
  const index = pantry.indexOf(item);
  if (index > -1) {
    pantry.splice(index, 1);
    alert(`${item} used! Remaining: ${pantry.join(", ")}`);
  } else {
    alert(`${item} is already used up.`);
  }
}

// Example API fetch (for cooking items)
async function fetchCookingItem(query) {
  try {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
    const data = await res.json();
    if (data.meals) {
      alert(`Example meal: ${data.meals[0].strMeal}`);
    } else {
      alert("No recipe found!");
    }
  } catch (error) {
    console.error("API Error:", error);
  }
}