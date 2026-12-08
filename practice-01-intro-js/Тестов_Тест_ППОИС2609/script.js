const toggleBtn = document.querySelector('#theme-toggle');
const statusEl = document.querySelector('#status');
const counterEl = document.querySelector('#counter');

let count = 0;

toggleBtn.addEventListener('click', () => {
  count += 1;
  const isDark = document.body.classList.toggle('dark-theme');
  statusEl.textContent = isDark ? 'Тема: тёмная' : 'Тема: светлая';
  counterEl.textContent = `Переключений: ${count}`;
});
