# Zadanie 1: Zamówienie, którego ma nie być

Magazyn widzi listę zamówień do wysłania. Klient anulował zamówienie Z-104, więc nikt nie może go spakować. Lista pojawia się 2 sekundy po wczytaniu strony.

Twój plik: `orders.spec.ts` w tym folderze. Aplikacja po uruchomieniu `npm run app`: http://127.0.0.1:3210/orders

## Wymagania

- Do czasu pojawienia się listy strona pokazuje "Wczytuję zamówienia".
- Na liście "Do wysłania" są zamówienia Z-101, Z-102 i Z-105, w tej kolejności.
- Anulowanego zamówienia Z-104 nie ma na liście.
- Po wczytaniu strona podaje liczbę zamówień z listy.

## Co ma sprawdzić test

- Komunikat, który widać podczas wczytywania.
- Trzy właściwe zamówienia na liście.
- Brak Z-104 po wczytaniu danych.

Nie używaj stałej pauzy, na przykład `waitForTimeout()`.

## Uruchom

```
npm run task orders
npm run check orders
```

Pierwsze polecenie uruchamia Twój test na poprawnej wersji aplikacji. Drugie sprawdza też, czy test wykrywa celowy błąd.

## Podpowiedzi

Otwieraj po jednej, od najmniejszej.

<details>
<summary>Podpowiedź 1</summary>

Zastanów się, co widzi test w pierwszej sekundzie. Czy Z-104 jest wtedy na stronie?

</details>

<details>
<summary>Podpowiedź 2</summary>

Asercja o braku elementu przechodzi także na pustej liście. Najpierw potrzebujesz dowodu, że dane już są.

</details>

<details>
<summary>Podpowiedź 3</summary>

Elementy listy znajdziesz tak: `page.getByRole('list', { name: 'Do wysłania' }).getByRole('listitem')`. Sprawdź je wszystkie naraz: `toHaveText()` z tablicą trzech wyrażeń, na przykład `[/Z-101/, /Z-102/, /Z-105/]`. Taka asercja poczeka na dane i nie przepuści czwartego elementu.

</details>

## Po zadaniu

Zadanie jest gotowe, gdy `npm run check orders` napisze "Zielony na poprawnej wersji, czerwony na wersji z błędem". Wtedy porównaj swój test z rozwiązaniem. Znajdziesz je razem z omówieniem w folderze `solutions/1-orders`.
