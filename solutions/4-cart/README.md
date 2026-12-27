# Omówienie: koszyk z nieznanym błędem

- Pierwsze dwa testy sprawdzają koszyk poniżej progu i dokładnie na nim. Oba przechodzą także na wersji z błędem, więc próg działa podczas dodawania.
- Trzeci test wraca poniżej progu. Koszyk jest wart 200 pkt, więc dostawa powinna kosztować 30 pkt. Aplikacja z błędem nadal pokazuje 0.
- Wszystkie testy sprawdzają całe podsumowanie. Widać dzięki temu, że zła dostawa psuje też kwotę "Razem".

**Błąd w aplikacji:** dostawa, która raz stała się darmowa, zostaje darmowa także po odjęciu produktów. Zgłoszenie mogłoby brzmieć: "Dodaj trzy kubki i odejmij jeden. Dostawa powinna kosztować 30 pkt, a kosztuje 0".

**Częsta pomyłka:** oczekiwany wynik przepisany z ekranu. Test z "Dostawa: 0 pkt" utrwala błąd i robi się czerwony dopiero po jego naprawie.

**Wniosek:** sprawdzaj też drogę powrotną, na przykład dodanie i odjęcie. Oczekiwany wynik policz z wymagań, zanim spojrzysz na ekran.
