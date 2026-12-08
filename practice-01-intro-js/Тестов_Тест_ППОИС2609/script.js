var count = 0;

function toggleTheme() {
  count++;
  document.body.classList.toggle('dark-theme');
  document.querySelector('#status').innerHTML = 'Переключений: ' + count;
}
