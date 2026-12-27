// A cart paid with points, with free delivery from a threshold.
import { hasBug } from '/version.js';

const rewards = [
  { name: 'Kubek', points: 100 },
  { name: 'Notes', points: 40 },
  { name: 'Plecak', points: 250 },
];
const delivery = { points: 30, freeFrom: 300 };
const quantities = new Map();
let wasFree = false;

function createItem(text, action, name, by) {
  const item = document.createElement('li');
  const label = document.createElement('span');
  const button = document.createElement('button');
  label.textContent = text;
  button.type = 'button';
  button.textContent = `${action}: ${name}`;
  button.addEventListener('click', () => change(name, by));
  item.append(label, button);
  return item;
}

function show() {
  const sum = rewards.reduce(
    (total, { name, points }) => total + points * (quantities.get(name) ?? 0),
    0,
  );
  // The bug: delivery that was free once stays free, also below the threshold.
  wasFree = sum > 0 && (wasFree || sum >= delivery.freeFrom);
  const isFree = sum === 0 || sum >= delivery.freeFrom || (hasBug && wasFree);
  const cost = isFree ? 0 : delivery.points;

  document
    .querySelector('[data-items]')
    .replaceChildren(
      ...[...quantities].map(([name, count]) =>
        createItem(`${name}, sztuk: ${count}`, 'Odejmij', name, -1),
      ),
    );
  document.querySelector('[data-empty]').hidden = quantities.size > 0;
  document.querySelector('[data-summary]').replaceChildren(
    ...[`Produkty: ${sum} pkt`, `Dostawa: ${cost} pkt`, `Razem: ${sum + cost} pkt`].map((text) => {
      const line = document.createElement('li');
      line.textContent = text;
      return line;
    }),
  );
}

function change(name, by) {
  const count = (quantities.get(name) ?? 0) + by;
  if (count > 0) quantities.set(name, count);
  else quantities.delete(name);
  show();
  // The list is new, so the focus goes back to the same button or to the heading.
  if (by < 0) {
    const buttons = [...document.querySelectorAll('[data-items] button')];
    const same = buttons.find(({ textContent }) => textContent === `Odejmij: ${name}`);
    (same ?? document.getElementById('cart')).focus();
  }
}

document
  .querySelector('[data-rewards]')
  .append(
    ...rewards.map(({ name, points }) => createItem(`${name}, ${points} pkt`, 'Dodaj', name, 1)),
  );
show();
