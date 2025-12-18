function generatePlan() {
  const age = document.getElementById('age').value;
  const height = document.getElementById('height').value;
  const weight = document.getElementById('weight').value;
  const planDiv = document.getElementById('plan');

  if (!age || !height || !weight) {
    planDiv.innerHTML = "<p>Please fill all the details!</p>";
    return;
  }

  const diet = {
    Monday: ["Boiled eggs + oats", "Grilled chicken + rice", "Paneer salad + sprouts"],
    Tuesday: ["Greek yogurt + fruits", "Egg curry + brown rice", "Tofu stir fry + veggies"],
    Wednesday: ["Peanut butter toast", "Fish curry + veggies", "Lentil soup + boiled eggs"],
    Thursday: ["Omelette + milk", "Grilled tofu + quinoa", "Chickpea salad + curd"],
    Friday: ["Boiled eggs + smoothie", "Chicken wrap + salad", "Dal + rice + paneer"],
    Saturday: ["Scrambled eggs + oats", "Fish + veggies", "Protein shake + nuts"],
    Sunday: ["Egg sandwich", "Chicken biryani (less oil)", "Milk + banana + almonds"]
  };

  let output = `<h2>Your Weekly Protein Diet Plan</h2>`;
  for (const [day, meals] of Object.entries(diet)) {
    output += `
      <div class="day-plan">
        <h3>${day}</h3>
        <p><b>Breakfast:</b> ${meals[0]}</p>
        <p><b>Lunch:</b> ${meals[1]}</p>
        <p><b>Dinner:</b> ${meals[2]}</p>
      </div>`;
  }

  planDiv.innerHTML = output;
}