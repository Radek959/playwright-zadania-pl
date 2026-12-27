// Closing a ticket moves the ones below, while a test is still working on the list.
import { hasBug } from '/version.js';

const tickets = [
  { title: 'Drukarka nie drukuje', priority: 'Pilne' },
  { title: 'Pęknięta klawiatura', priority: 'Zwykłe' },
  { title: 'Brak dostępu do poczty', priority: 'Pilne' },
  { title: 'Nowy monitor', priority: 'Zwykłe' },
  { title: 'Zablokowane konto', priority: 'Pilne' },
];
const open = document.querySelector('[data-open]');
const closed = document.querySelector('[data-closed]');
const items = new Map();

const showCount = () => {
  document.querySelector('[role="status"]').textContent =
    `Otwarte zgłoszenia: ${open.children.length}`;
};

function close(title) {
  // The bug: one urgent ticket closes a usual one.
  const isWrong = hasBug && title === 'Brak dostępu do poczty';
  const item = items.get(isWrong ? 'Nowy monitor' : title);
  if (item.parentElement === closed) return;
  const next = item.nextElementSibling ?? item.previousElementSibling;
  item.querySelector('button').remove();
  closed.prepend(item);
  showCount();
  // The clicked button is gone, so the focus goes to the next one or to the heading.
  (next?.querySelector('button') ?? document.getElementById('open')).focus();
}

for (const { title, priority } of tickets) {
  const item = document.createElement('li');
  const name = document.createElement('span');
  const mark = document.createElement('strong');
  const button = document.createElement('button');
  name.textContent = title;
  mark.textContent = priority;
  button.type = 'button';
  button.textContent = 'Zamknij';
  button.addEventListener('click', () => close(title));
  item.append(name, mark, button);
  items.set(title, item);
  open.append(item);
}
showCount();
