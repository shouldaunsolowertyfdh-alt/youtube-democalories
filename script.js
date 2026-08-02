const form = document.getElementById('foodForm');
const foodInput = document.getElementById('food');
const caloriesInput = document.getElementById('calories');
const list = document.getElementById('list');
const total = document.getElementById('total');
const count = document.getElementById('count');
const searchInput = document.getElementById('search');
const exportBtn = document.getElementById('exportBtn');
const eaten = document.getElementById('eaten');
const remaining = document.getElementById('remaining');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const goalMessage = document.getElementById('goalMessage');
const themeToggle = document.getElementById('themeToggle');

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
  calories,
  time: new Date().toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit'
  })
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

const searchText = searchInput.value.toLowerCase();

  let totalCalories = 0;

  foods
  .filter(item => item.food.toLowerCase().includes(searchText))
  .forEach(item => {
    totalCalories += item.calories;

    const li = document.createElement('li');

const info = document.createElement('span');
info.textContent = `${item.food} — ${item.calories} ккал${item.time ? ' • ' + item.time : ''}`;

const deleteBtn = document.createElement('button');
deleteBtn.textContent = '🗑️';
deleteBtn.className = 'delete-btn';

deleteBtn.addEventListener('click', function () {
  foods = foods.filter(foodItem => foodItem.id !== item.id);
  saveFoods();
  renderFoods();
});

li.appendChild(info);
li.appendChild(deleteBtn);

list.appendChild(li);
  });

  total.textContent = `Всего: ${totalCalories} ккал`;
count.textContent = `Продуктов: ${foods.length}`;

const dailyGoal = 2200;

eaten.textContent = `${totalCalories} ккал`;

const remainingCalories = Math.max(dailyGoal - totalCalories, 0);
remaining.textContent = `${remainingCalories} ккал`;

const percent = Math.min((totalCalories / dailyGoal) * 100, 100);
progressFill.style.width = `${percent}%`;
progressText.textContent = `${Math.round(percent)}% от цели`;

if (totalCalories >= dailyGoal) {
  progressFill.style.background = 'linear-gradient(90deg, #f59e0b, #fbbf24)';
  goalMessage.classList.remove('hidden');
} else {
  progressFill.style.background = 'linear-gradient(90deg, #22c55e, #3b82f6)';
  goalMessage.classList.add('hidden');
}
}

function saveFoods() {
  localStorage.setItem('foods', JSON.stringify(foods));
}

searchInput.addEventListener('input', renderFoods);

exportBtn.addEventListener('click', function () {
  if (foods.length === 0) {
    alert('Список пуст');
    return;
  }

  const text = foods
    .map(item => `${item.food} — ${item.calories} ккал${item.time ? ' • ' + item.time : ''}`)
    .join('\n');

  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });

  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'calories-list.txt';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});

// Переключение темы
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'light') {
  document.body.classList.add('light-theme');
  themeToggle.textContent = '☀️ Светлая тема';
}

themeToggle.addEventListener('click', function () {
  document.body.classList.toggle('light-theme');

  if (document.body.classList.contains('light-theme')) {
    localStorage.setItem('theme', 'light');
    themeToggle.textContent = '☀️ Светлая тема';
  } else {
    localStorage.setItem('theme', 'dark');
    themeToggle.textContent = '🌙 Тёмная тема';
  }
});