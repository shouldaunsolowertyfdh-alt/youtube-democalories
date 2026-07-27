// Simple calorie counter
const foodInput = document.getElementById('food');
const calInput = document.getElementById('calories');
const addBtn = document.getElementById('addBtn');
const listEl = document.getElementById('list');
const totalEl = document.getElementById('total');

let total = 0;

function updateTotal() {
    totalEl.textContent = `Total: ${total} cal`;
}

function addEntry() {
    const food = foodInput.value.trim();
    const cal = Number(calInput.value);
    if (!food || isNaN(cal) || cal <= 0) {
        alert('Please enter a food name and a positive calorie value.');
        return;
    }
    const li = document.createElement('li');
    li.innerHTML = `<span>${food}</span><span>${cal} cal</span>`;
    listEl.appendChild(li);
    total += cal;
    updateTotal();
    foodInput.value = '';
    calInput.value = '';
}

addBtn.addEventListener('click', addEntry);
