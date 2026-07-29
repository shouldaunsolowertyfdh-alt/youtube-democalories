const form = document.getElementById('foodForm');
const foodInput = document.getElementById('food');
const caloriesInput = document.getElementById('calories');
const list = document.getElementById('list');
const total = document.getElementById('total');

let foods = JSON.parse(localStorage.getItem('foods')) || [];

renderFoods();

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const food = foodInput.value.trim();
  const calories = Number(caloriesInput.value);

  if (food === '' || calories <= 0) {
    alert('Введите название продукта и количество калорий');
    return;
  }

  const item = {
    id: Date.now(),
    food,
    calories
  };

  foods.push(item);
  saveFoods();
  renderFoods();

  foodInput.value = '';
  caloriesInput.value = '';
  foodInput.focus();
});

function renderFoods() {
  list.innerHTML = '';

  let totalCalories = 0;

  foods.forEach(item => {
    totalCalories += item.calories;

    const li = document.createElement('li');
    li.innerHTML = `
      <span>${item.food}</span>
      <span>${item.calories} ккал</span>
    `;

    list.appendChild(li);
  });

  total.textContent = `Всего: ${totalCalories} ккал`;
}

function saveFoods() {
  localStorage.setItem('foods', JSON.stringify(foods));
}