# Zadanie 4: Koszyk z nieznanym błędem

W sklepie z nagrodami płaci się punktami. Wersja z celowym błędem łamie jedno z wymagań. Które? Tego dowiesz się z własnych testów.

Twój plik: `cart.spec.ts` w tym folderze. Potrzebujesz w nim kilku testów. Aplikacja po uruchomieniu `npm run app`: http://127.0.0.1:3210/cart

## Wymagania

- Przycisk "Dodaj" zwiększa liczbę sztuk produktu o jeden, a "Odejmij" zmniejsza ją o jeden. Produkt bez sztuk znika z koszyka.
- "Produkty" to suma punktów za wszystkie sztuki w koszyku: Kubek 100, Notes 40, Plecak 250.
- W niepustym koszyku "Dostawa" kosztuje 30 pkt, gdy produkty są warte mniej niż 300 pkt. Od 300 pkt jest darmowa. Decyduje obecna zawartość koszyka.
- "Razem" to suma produktów i dostawy.
- Pusty koszyk pokazuje "Koszyk jest pusty", a w podsumowaniu same zera.

## Co ma sprawdzić test

- Podsumowanie koszyka w różnych stanach. Oczekiwane liczby zapisz na podstawie wymagań, zanim uruchomisz aplikację.
- Co najmniej jeden przypadek, który jest zielony na poprawnej wersji i czerwony na wersji z błędem.
- Na koniec opisz błąd jednym zdaniem: co zrobić, co powinno się stać i co się dzieje.

## Uruchom

```
npm run task cart
npm run check cart
```

Pierwsze polecenie uruchamia Twój test na poprawnej wersji aplikacji. Drugie sprawdza też, czy test wykrywa celowy błąd.

## Podpowiedzi

Otwieraj po jednej, od najmniejszej.

<details>
<summary>Podpowiedź 1</summary>

Jedno dodanie i jedno odjęcie nie wystarczy. Wypisz stany, w których może być koszyk, i przejścia między nimi.

</details>

<details>
<summary>Podpowiedź 2</summary>

Przyjrzyj się wymaganiu z progiem. Do progu można dojść z dwóch stron.

</details>

<details>
<summary>Podpowiedź 3</summary>

Dodaj trzy kubki, sprawdź podsumowanie, a potem odejmij jeden. Ile powinna kosztować dostawa?

</details>

## Po zadaniu

Zadanie jest gotowe, gdy `npm run check cart` napisze "Zielony na poprawnej wersji, czerwony na wersji z błędem". Wtedy porównaj swój test z rozwiązaniem. Znajdziesz je razem z omówieniem w folderze `solutions/4-cart`.
