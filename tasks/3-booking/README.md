# Zadanie 3: Rezerwacja sali

Sala mieści 12 osób. Formularz ma trzy pola i przy każdym własny komunikat. Testy mają pokazać, która reguła przestała działać.

Twój plik: `booking.spec.ts` w tym folderze. Potrzebujesz w nim kilku testów. Aplikacja po uruchomieniu `npm run app`: http://127.0.0.1:3210/booking

## Wymagania

- Puste pole "Imię i nazwisko" daje komunikat "Błąd: Wpisz imię i nazwisko".
- Adres e-mail ma tekst przed znakiem @, a po nim domenę z kropką, na przykład example.com. Inna wartość daje komunikat "Błąd: Wpisz e-mail, na przykład anna@example.com".
- "Liczba osób" to liczba całkowita od 1 do 12. Każda inna wartość daje komunikat "Błąd: Wpisz liczbę od 1 do 12". Zera na początku nie zmieniają liczby, więc 012 to poprawna wartość 12.
- Komunikat jest połączony z polem, więc czytnik ekranu odczyta go razem z nazwą pola.
- Poprawna rezerwacja kończy się tekstem "Rezerwacja przyjęta" i liczbą osób. Przy błędzie tego tekstu nie ma.

## Co ma sprawdzić test

- Każda reguła osobno, razem z jej komunikatem.
- Najmniejsza i największa dozwolona liczba osób.
- Najbliższe liczby osób poza zakresem, z obu stron.
- Adres bez znaku @ i adres bez domeny.

## Uruchom

```
npm run task booking
npm run check booking
```

Pierwsze polecenie uruchamia Twój test na poprawnej wersji aplikacji. Drugie sprawdza też, czy test wykrywa celowy błąd.

## Podpowiedzi

Otwieraj po jednej, od najmniejszej.

<details>
<summary>Podpowiedź 1</summary>

Zacznij od jednego testu z poprawnymi danymi. W każdym następnym zmień tylko jedno pole.

</details>

<details>
<summary>Podpowiedź 2</summary>

Granice to 1 i 12. Weź je oraz ich sąsiadów spoza zakresu: 0 i 13.

</details>

<details>
<summary>Podpowiedź 3</summary>

Pole znajdziesz przez `page.getByLabel('Liczba osób')`, a wypełnisz je metodą `fill()`. Komunikat połączony z polem sprawdzi `toHaveAccessibleDescription()`. Gdy testy zaczną się powtarzać, zapisz przypadki w tablicy i utwórz testy w pętli.

</details>

## Po zadaniu

Zadanie jest gotowe, gdy `npm run check booking` napisze "Zielony na poprawnej wersji, czerwony na wersji z błędem". Wtedy porównaj swój test z rozwiązaniem. Znajdziesz je razem z omówieniem w folderze `solutions/3-booking`.
