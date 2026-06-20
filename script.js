// Navigation between pages
function navigate(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
}

// Modal
function openModal() {
  document.getElementById("infoModal").style.display = "block";
}

function closeModal() {
  document.getElementById("infoModal").style.display = "none";
}

// Profile
function saveProfile() {
  const profile = {
    name: document.getElementById("name").value,
    age: document.getElementById("age").value,
    height: document.getElementById("height").value,
    weight: document.getElementById("weight").value,
    goal: document.getElementById("goal").value
  };

  localStorage.setItem("profile", JSON.stringify(profile));
  document.getElementById("profileData").textContent = JSON.stringify(profile, null, 2);
}

// Nutrition
function saveMeal() {
  const meal = document.getElementById("meal").value;
  const calories = document.getElementById("calories").value;

  if (meal && calories) {
    let meals = JSON.parse(localStorage.getItem("meals")) || [];
    meals.push({ meal, calories });
    localStorage.setItem("meals", JSON.stringify(meals));

    const li = document.createElement("li");
    li.textContent = `${meal} - ${calories} kcal`;
    document.getElementById("mealList").appendChild(li);
  }
}

// Progress
function saveProgress() {
  const weight = document.getElementById("weightProgress").value;

  if (weight) {
    let progress = JSON.parse(localStorage.getItem("progress")) || [];
    progress.push(weight);
    localStorage.setItem("progress", JSON.stringify(progress));

    const li = document.createElement("li");
    li.textContent = `Weight: ${weight} kg`;
    document.getElementById("progressList").appendChild(li);
  }
}
