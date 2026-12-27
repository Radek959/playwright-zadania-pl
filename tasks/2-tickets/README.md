# Zadanie 2: Zamknij pilne zgłoszenia

Dział pomocy ma pięć otwartych zgłoszeń. Trzy są pilne. Test ma zamknąć tylko te trzy i potwierdzić, że zwykłe zostały na swoim miejscu.

Twój plik: `tickets.spec.ts` w tym folderze. Aplikacja po uruchomieniu `npm run app`: http://127.0.0.1:3210/tickets

## Wymagania

- Po otwarciu strony na liście "Otwarte" jest pięć zgłoszeń, a lista "Zamknięte" jest pusta.
- Przycisk "Zamknij" przenosi na listę "Zamknięte" to zgłoszenie, przy którym jest przycisk.
- Ostatnio zamknięte zgłoszenie jest na górze listy "Zamknięte".
- Pozostałe otwarte zgłoszenia nie zmieniają się i zostają w tej samej kolejności.

## Co ma sprawdzić test

- Zamknięcie wszystkich zgłoszeń z oznaczeniem "Pilne".
- Każde z nich jest na liście "Zamknięte".
- Na liście "Otwarte" zostały oba zwykłe zgłoszenia.

## Uruchom

```
npm run task tickets
npm run check tickets
```

Pierwsze polecenie uruchamia Twój test na poprawnej wersji aplikacji. Drugie sprawdza też, czy test wykrywa celowy błąd.

## Podpowiedzi

Otwieraj po jednej, od najmniejszej.

<details>
<summary>Podpowiedź 1</summary>

Zamknij ręcznie pierwsze zgłoszenie i zobacz, które jest teraz pierwsze. Które miejsca na liście zajmują teraz pozostałe?

</details>

<details>
<summary>Podpowiedź 2</summary>

Lokalizator nie pamięta elementu. Playwright szuka go od nowa przy każdej akcji. Wskazuj więc zgłoszenie po tym, co się nie zmienia, czyli po tytule.

</details>

<details>
<summary>Podpowiedź 3</summary>

Zawęź listę do jednego zgłoszenia: `open.filter({ hasText: title })`, gdzie `open` to elementy listy "Otwarte". Po każdym kliknięciu sprawdź, co jest na górze listy "Zamknięte", i dopiero wtedy zamykaj następne.

</details>

## Po zadaniu

Zadanie jest gotowe, gdy `npm run check tickets` napisze "Zielony na poprawnej wersji, czerwony na wersji z błędem". Wtedy porównaj swój test z rozwiązaniem. Znajdziesz je razem z omówieniem w folderze `solutions/2-tickets`.
