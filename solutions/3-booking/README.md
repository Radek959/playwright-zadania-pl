# Omówienie: rezerwacja sali

- Każdy test zaczyna od poprawnych danych i psuje jedno pole. Gdy zawiedzie, jego nazwa mówi, która reguła i dla jakiej wartości.
- Metoda `toHaveAccessibleDescription()` sprawdza opis pola, który dostaje czytnik ekranu. Komunikat przy złym polu nie przejdzie, choć byłby widoczny na stronie.
- Dokładnie jeden komunikat na stronie potwierdza, że formularz nie zgłasza błędów przy poprawnych polach.

**Błąd w aplikacji:** formularz przyjmuje 13 osób. Większe liczby odrzuca, więc błąd widać tylko tuż za granicą.

**Częsta pomyłka:** trzy złe pola w jednym teście i liczba osób 99. Ta liczba leży daleko od granicy, więc formularz odrzuca ją także w wersji z błędem.

**Wniosek:** zacznij od poprawnych danych i zmieniaj jedną rzecz. Limit sprawdzaj na nim samym i na pierwszej wartości za nim.
