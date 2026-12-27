// A form with three rules, each with its own message. Nothing is sent.
import { hasBug } from '/version.js';

// The bug: one person over the limit is still accepted.
const maxPeople = hasBug ? 13 : 12;

const rules = {
  name: {
    isValid: (value) => value !== '',
    message: 'Wpisz imię i nazwisko',
  },
  email: {
    isValid: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    message: 'Wpisz e-mail, na przykład anna@example.com',
  },
  people: {
    isValid: (value) => /^\d+$/.test(value) && Number(value) >= 1 && Number(value) <= maxPeople,
    message: 'Wpisz liczbę od 1 do 12',
  },
};
const form = document.querySelector('form');
const status = document.querySelector('[role="status"]');

function check(id) {
  const input = document.getElementById(id);
  const error = document.getElementById(`${id}-error`);
  const isValid = rules[id].isValid(input.value.trim());
  error.hidden = isValid;
  error.textContent = isValid ? '' : `Błąd: ${rules[id].message}`;
  if (isValid) {
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
  } else {
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', error.id);
  }
  return isValid;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const wrong = Object.keys(rules).filter((id) => !check(id));
  status.textContent = wrong.length
    ? ''
    : `Rezerwacja przyjęta. Liczba osób: ${Number(document.getElementById('people').value)}`;
  if (wrong.length) document.getElementById(wrong[0]).focus();
});
form.querySelector('button').disabled = false;
