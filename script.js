// Full Mess Menu Data
const menuData = {
  Monday: {
    breakfast: "Tea + Chola Puri (4) + Milk + Curd + Pickle + Papaya Fruit",
    lunch: "Rice + Roti + Mix Dal + Aloo Bhurji + Papad (1) + Salad + Curd",
    dinnerVeg: "Rice + Roti + Mater Paneer + Dal Tadka + Kheer",
    dinnerNonVeg: "Rice + Roti + Chicken Curry"
  },
  Tuesday: {
    breakfast: "Paneer Paratha (2) + Pickle + Sauce + Tea + Apple",
    lunch: "Rice + Roti + Palak Paneer + Masala Chola + Curd",
    dinnerVeg: "Rice + Roti + Kadhi Pakoda + Rajma + Onion Chutney",
    dinnerNonVeg: "Rice + Roti + Fried Mutton"
  },
  Wednesday: {
    breakfast: "Bread Jam + Omelette (2) + Milk + Tea + Banana",
    lunch: "Rice + Roti + Black Chana + Aloo Gobhi + Salad + Curd",
    dinnerVeg: "Rice + Roti + Shahi Paneer + Dal Fry + Seviyan Kheer",
    dinnerNonVeg: "Rice + Roti + Chicken Rogan Josh"
  },
  Thursday: {
    breakfast: "Aloo Paratha (2) + Pickle + Curd + Tea + Orange",
    lunch: "Rice + Roti + Mix Veg + Rajma + Salad",
    dinnerVeg: "Rice + Roti + Malai Kofta + Dal Tadka + Halwa",
    dinnerNonVeg: "Rice + Roti + Mutton Curry"
  },
  Friday: {
    breakfast: "Poori (4) + Aloo Curry + Milk + Tea + Apple",
    lunch: "Rice + Roti + Kadhi + Aloo Baingan + Salad + Curd",
    dinnerVeg: "Rice + Roti + Paneer Butter Masala + Dal Makhani + Gulab Jamun",
    dinnerNonVeg: "Rice + Roti + Fish Curry"
  },
  Saturday: {
    breakfast: "Idli (4) + Sambar + Coconut Chutney + Tea + Banana",
    lunch: "Rice + Roti + Rajma + Bhindi Fry + Salad",
    dinnerVeg: "Rice + Roti + Paneer Bhurji + Dal Tadka + Kheer",
    dinnerNonVeg: "Rice + Roti + Chicken Korma"
  },
  Sunday: {
    breakfast: "Chola Bhature (2) + Pickle + Tea + Mango",
    lunch: "Rice + Roti + Dal Makhani + Aloo Matar + Salad",
    dinnerVeg: "Rice + Roti + Paneer Do Pyaza + Mix Dal + Ice Cream",
    dinnerNonVeg: "Rice + Roti + Mutton Rogan Josh"
  }
};

// Dummy Polls Data
let polls = [
  {
    id: 1,
    question: "Would you like only 3 Bhature or Unlimited Roti?",
    options: { "3 Bhature": 10, "Unlimited Roti": 5 }
  }
];

// Dummy Feedbacks
let feedbacks = [];

// Render Menu
function renderMenu(day) {
  const menu = menuData[day];
  const div = document.getElementById("menu");
  div.innerHTML = `
    <h2>${day}</h2>
    <p><b>Breakfast:</b> ${menu.breakfast}</p>
    <p><b>Lunch:</b> ${menu.lunch}</p>
    <p><b>Dinner Veg:</b> ${menu.dinnerVeg}</p>
    <p><b>Dinner Non-Veg:</b> ${menu.dinnerNonVeg}</p>
  `;
}

// Feedback
function initFeedback() {
  const form = document.getElementById("feedbackForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const meal = document.getElementById("meal").value;
    const rating = parseInt(document.getElementById("rating").value);
    const comment = document.getElementById("comment").value;

    feedbacks.push({ meal, rating, comment });
    renderFeedbacks();
  });
}

function renderFeedbacks() {
  const list = document.getElementById("feedbackList");
  list.innerHTML = feedbacks
    .map(f => `<p>${f.meal} – ⭐${f.rating} – ${f.comment}</p>`)
    .join("");
}

// Polls
function renderPolls() {
  const div = document.getElementById("polls");
  div.innerHTML = polls.map(p => `
    <div>
      <h3>${p.question}</h3>
      ${Object.entries(p.options).map(([opt, votes]) => `
        <button onclick="vote(${p.id}, '${opt}')">${opt} (${votes})</button>
      `).join("")}
    </div>
  `).join("");
}

function vote(id, option) {
  const poll = polls.find(p => p.id === id);
  poll.options[option]++;
  renderPolls();
}

// Admin Chart
function renderChart() {
  const ctx = document.getElementById("chart").getContext("2d");
  new Chart(ctx, {
    type: "bar",
    data: {
      labels: feedbacks.map((f, i) => `${f.meal}-${i}`),
      datasets: [{
        label: "Ratings",
        data: feedbacks.map(f => f.rating),
        backgroundColor: "rgba(54, 162, 235, 0.6)"
      }]
    }
  });
}
