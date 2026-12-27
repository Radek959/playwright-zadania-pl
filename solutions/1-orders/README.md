# Omówienie: zamówienie, którego ma nie być

- Pierwsza asercja sprawdza komunikat od razu po otwarciu strony, zanim pojawi się lista.
- Asercja `toHaveText()` z tablicą powtarza sprawdzenie, dopóki lista nie ma dokładnie trzech elementów o podanych tekstach. Domyślny limit to 5 sekund, więc 2 sekundy opóźnienia się mieszczą.
- Osobna asercja o braku Z-104 nie jest potrzebna. Czwarty element oznaczałby inną długość listy i test byłby czerwony.

**Błąd w aplikacji:** na liście jest także anulowane zamówienie Z-104.

**Częsta pomyłka:** sama asercja `await expect(page.getByText('Z-104')).toHaveCount(0)`. Zaraz po otwarciu strony lista jest pusta, więc test przechodzi, zanim pojawią się dane. Jest zielony także na wersji z błędem.

**Wniosek:** zanim sprawdzisz, że czegoś nie ma, udowodnij, że reszta danych już jest.
