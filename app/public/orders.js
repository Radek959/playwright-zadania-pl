// Orders come after a delay. A canceled one must never be on the list.
import { hasBug } from '/version.js';

const loadingTime = 2000;
const orders = [
  { number: 'Z-101', city: 'Kalisz', isCanceled: false },
  { number: 'Z-102', city: 'Gdynia', isCanceled: false },
  { number: 'Z-104', city: 'Lublin', isCanceled: true },
  { number: 'Z-105', city: 'Opole', isCanceled: false },
];

function show() {
  // The bug: canceled orders stay.
  const toSend = orders.filter(({ isCanceled }) => hasBug || !isCanceled);
  const items = toSend.map(({ number, city }) => {
    const item = document.createElement('li');
    item.textContent = `${number}, ${city}`;
    return item;
  });
  document.querySelector('[data-orders]').append(...items);
  document.querySelector('[role="status"]').textContent = `Liczba zamówień: ${toSend.length}`;
}

window.addEventListener('load', () => setTimeout(show, loadingTime));
