
// ===== ЭЛЕМЕНТЫ =====
const form = document.getElementById('foodForm');
const foodInput = document.getElementById('food');
const caloriesInput = document.getElementById('calories');
const mealType = document.getElementById('mealType');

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

const proteinTotal = document.getElementById('proteinTotal');
const fatTotal = document.getElementById('fatTotal');
const carbTotal = document.getElementById('carbTotal');

const goalInput = document.getElementById('goalInput');
const saveGoalBtn = document.getElementById('saveGoalBtn');

// ===== ДАННЫЕ =====
let foods = JSON.parse(localStorage.getItem('foods')) || [];

let dailyGoal = Number(localStorage.getItem('dailyGoal')) || 2200;
goalInput.value = dailyGoal;

// ===== АВТОПОДСТАНОВКА КАЛОРИЙ =====
foodInput.addEventListener('input', function () {
  const value = foodInput.value.trim().toLowerCase();

  if (products[value]) {
    caloriesInput.value = products[value].calories;
  } else {
    caloriesInput.value = '';
  }
});

// ===== СОХРАНЕНИЕ ЦЕЛИ =====
saveGoalBtn.addEventListener('click', function () {
  const newGoal = Number(goalInput.value);

  if (newGoal >= 500 && newGoal <= 10000) {
    dailyGoal = newGoal;
    localStorage.setItem('dailyGoal', dailyGoal);
    renderFoods();
  }
});

// ===== ДОБАВЛЕНИЕ ПРОДУКТА =====
form.addEventListener('submit', function (event) {
  event.preventDefault();

  const food = foodInput.value.trim();

  if (food === '') {
    alert('Введите название продукта');
    return;
  }

  let calories = Number(caloriesInput.value);

  const productData = products[food.toLowerCase()];

  if (productData && !calories) {
    calories = productData.calories;
  }

  if (!calories || calories <= 0) {
    alert('Введите количество калорий');
    return;
  }

  const item = {
    id: Date.now(),
    food,
    calories,
    protein: productData ? productData.protein : 0,
    fat: productData ? productData.fat : 0,
    carbs: productData ? productData.carbs : 0,
    meal: mealType.value,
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
  mealType.value = 'Завтрак';

  foodInput.focus();
});

// ===== СОХРАНЕНИЕ =====
function saveFoods() {
  localStorage.setItem('foods', JSON.stringify(foods));
}

// ===== ПОИСК =====
searchInput.addEventListener('input', renderFoods);

// ===== РЕНДЕР =====
function renderFoods() {
  list.innerHTML = '';

  const searchText = searchInput.value.toLowerCase();

  const meals = ['Завтрак', 'Обед', 'Ужин', 'Перекус'];

  let totalCalories = 0;
  let totalProtein = 0;
  let totalFat = 0;
  let totalCarbs = 0;

  meals.forEach(meal => {
    const mealFoods = foods.filter(
      item =>
        item.meal === meal &&
        item.food.toLowerCase().includes(searchText)
    );

    const mealCalories = mealFoods.reduce(
      (sum, item) => sum + item.calories,
      0
    );

    const section = document.createElement('div');
    section.className = 'meal-section';

    const title = document.createElement('div');
    title.className = 'meal-title';
    title.textContent = `${meal} — ${mealCalories} ккал`;

    section.appendChild(title);

    mealFoods.forEach(item => {
      totalCalories += item.calories;
      totalProtein += item.protein || 0;
      totalFat += item.fat || 0;
      totalCarbs += item.carbs || 0;

      const li = document.createElement('li');

      const info = document.createElement('span');
      info.textContent =
        `${item.food} — ${item.calories} ккал` +
        (item.time ? ' • ' + item.time : '');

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

      section.appendChild(li);
    });

    list.appendChild(section);
  });

  total.textContent = `Всего: ${totalCalories} ккал`;
  count.textContent = `Продуктов: ${foods.length}`;

  eaten.textContent = `${totalCalories} ккал`;

  const remainingCalories = Math.max(dailyGoal - totalCalories, 0);
  remaining.textContent = `${remainingCalories} ккал`;

  const percent = Math.min((totalCalories / dailyGoal) * 100, 100);

  progressFill.style.width = `${percent}%`;
  progressText.textContent = `${Math.round(percent)}% от цели`;

  if (totalCalories >= dailyGoal) {
    progressFill.style.background =
      'linear-gradient(90deg, #f59e0b, #fbbf24)';
    goalMessage.classList.remove('hidden');
  } else {
    progressFill.style.background =
      'linear-gradient(90deg, #22c55e, #3b82f6)';
    goalMessage.classList.add('hidden');
  }

  proteinTotal.textContent = `${totalProtein.toFixed(1)} г`;
  fatTotal.textContent = `${totalFat.toFixed(1)} г`;
  carbTotal.textContent = `${totalCarbs.toFixed(1)} г`;
}

// ===== ЭКСПОРТ =====
exportBtn.addEventListener('click', function () {
  if (foods.length === 0) {
    alert('Список пуст');
    return;
  }

  const text = foods
    .map(item =>
      `${item.food} — ${item.calories} ккал` +
      ` | Б ${item.protein} Ж ${item.fat} У ${item.carbs}` +
      (item.time ? ' • ' + item.time : '')
    )
    .join('\n');

  const blob = new Blob([text], {
    type: 'text/plain;charset=utf-8'
  });

  const link = document.createElement('a');

  link.href = URL.createObjectURL(blob);
  link.download = 'calories-list.txt';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});

// ===== ТЕМА =====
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

// ===== ПЕРВЫЙ РЕНДЕР =====
renderFoods();

// ===== КАЛЬКУЛЯТОР НОРМЫ КАЛОРИЙ =====
const calculateBtn = document.getElementById('calculateBtn');
const resetCalcBtn = document.getElementById('resetCalcBtn');

const calcResult = document.getElementById('calcResult');
const resultCalories = document.getElementById('resultCalories');
const resultProtein = document.getElementById('resultProtein');
const resultFat = document.getElementById('resultFat');
const resultCarbs = document.getElementById('resultCarbs');

calculateBtn.addEventListener('click', function () {
  const gender = document.querySelector('input[name="gender"]:checked').value;
  const age = Number(document.getElementById('calcAge').value);
  const height = Number(document.getElementById('calcHeight').value);
  const weight = Number(document.getElementById('calcWeight').value);
  const activity = Number(document.getElementById('activity').value);
  const goal = document.querySelector('input[name="goalType"]:checked').value;

  if (!age || !height || !weight) {
    alert('Заполните возраст, рост и вес');
    return;
  }

  let bmr;

  if (gender === 'male') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  let calories = bmr * activity;

  if (goal === 'lose') calories -= 300;
  if (goal === 'gain') calories += 300;

  calories = Math.round(calories);

  const protein = Math.round(weight * 1.8);
  const fat = Math.round(weight * 0.9);

  const proteinKcal = protein * 4;
  const fatKcal = fat * 9;
  const carbs = Math.round((calories - proteinKcal - fatKcal) / 4);

  resultCalories.textContent = `${calories} ккал`;
  resultProtein.textContent = `${protein} г`;
  resultFat.textContent = `${fat} г`;
  resultCarbs.textContent = `${carbs} г`;

  calcResult.classList.remove('hidden');

  goalInput.value = calories;
  dailyGoal = calories;
  localStorage.setItem('dailyGoal', dailyGoal);
  renderFoods();
});

resetCalcBtn.addEventListener('click', function () {
  document.getElementById('calcAge').value = 15;
  document.getElementById('calcHeight').value = 170;
  document.getElementById('calcWeight').value = 60;
  document.getElementById('activity').value = '1.55';

  document.querySelector('input[value="female"]').checked = true;
  document.querySelector('input[value="maintain"]').checked = true;

  calcResult.classList.add('hidden');
});