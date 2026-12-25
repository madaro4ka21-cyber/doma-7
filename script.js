const greeting = document.getElementById('greeting');
const visits = document.getElementById('visits');
const lastVisit = document.getElementById('lastVisit');
const nameInput = document.getElementById('nameInput');
const saveNameBtn = document.getElementById('saveNameBtn');
const themeBtn = document.getElementById('themeBtn');
const noteInput = document.getElementById('noteInput');
const saveNoteBtn = document.getElementById('saveNoteBtn');
const deleteNoteBtn = document.getElementById('deleteNoteBtn');
const clearBtn = document.getElementById('clearBtn');

function init() {
  let name = localStorage.getItem('name');
  greeting.textContent = name ? 'Привет, ' + name + '!' : 'Привет, незнакомец!';
  if (name) nameInput.value = name;

  let count = Number(localStorage.getItem('visits') || 0) + 1;
  localStorage.setItem('visits', count);
  visits.textContent = 'Ты заходишь на страницу уже ' + count + ' раз';

  let last = localStorage.getItem('lastVisit');
  if (last) lastVisit.textContent = 'Последний заход: ' + last;
  localStorage.setItem('lastVisit', new Date().toLocaleString());

  let theme = localStorage.getItem('theme') || 'light';
  if (theme === 'dark') document.body.classList.add('dark');

  let note = localStorage.getItem('note') || '';
  noteInput.value = note;
}

saveNameBtn.addEventListener('click', () => {
  const name = nameInput.value.trim();
  if (name) {
    localStorage.setItem('name', name);
    greeting.textContent = 'Привет, ' + name + '!';
  }
});

themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});

saveNoteBtn.addEventListener('click', () => {
  localStorage.setItem('note', noteInput.value);
});

deleteNoteBtn.addEventListener('click', () => {
  localStorage.removeItem('note');
  noteInput.value = '';
});

clearBtn.addEventListener('click', () => {
  localStorage.clear();
  document.body.classList.remove('dark');
  greeting.textContent = 'Привет, незнакомец!';
  nameInput.value = '';
  noteInput.value = '';
  visits.textContent = 'Ты заходишь на страницу уже 1 раз';
  lastVisit.textContent = '';
});

init();
