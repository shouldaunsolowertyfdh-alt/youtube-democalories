const form = document.getElementById('foodForm');
const foodInput = document.getElementById('food');
const caloriesInput = document.getElementById('calories');
const list = document.getElementById('list');
const total = document.getElementById('total');

let totalCalories = 0;

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const food = foodInput.value.trim();
  const calories = Number(caloriesInput.value);

  if (food === '' || calories <= 0) {
    alert('Введите название продукта и количество калорий');
    return;
  }

  const li = document.createElement('li');
  li.innerHTML = `
    <span>${food}</span>
    <span>${calories} ккал ❌</span>
  `;

  li.addEventListener('click', function () {
    totalCalories -= calories;
    updateTotal();
    li.remove();
  });

  list.appendChild(li);

  totalCalories += calories;
  updateTotal();

  foodInput.value = '';
  caloriesInput.value = '';
  foodInput.focus();
});

function updateTotal() {
  total.textContent = `Всего: ${totalCalories} ккал`;
}