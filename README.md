# Playwright: zestaw startowy po polsku

Mały projekt do pierwszych testów automatycznych. Ma działający przykład, cztery zadania z podpowiedziami i aplikację do ćwiczeń w dwóch wersjach: poprawnej i z celowym błędem. Dzięki drugiej wersji sprawdzisz, czy Twój test naprawdę coś wykrywa.

Aplikacja i wszystkie dane są wymyślone. Po instalacji całość działa na Twoim komputerze, bez internetu i bez konta.

## Czego potrzebujesz

- [Node.js](https://nodejs.org/) w wersji 22 lub nowszej. Zestaw jest sprawdzony na 22 i 24. Swoją wersję sprawdzisz poleceniem `node --version`.
- Edytora kodu, na przykład [Visual Studio Code](https://code.visualstudio.com/).
- Podstaw pracy z terminalem: otwarcie folderu i uruchomienie polecenia.

Składni TypeScriptu nauczysz się po drodze. W zadaniach wystarczą stałe, funkcje i pętle.

## Start w 5 krokach

**1. Pobierz projekt.** Na stronie repozytorium wybierz "Code", potem "Download ZIP" i rozpakuj plik. Jeśli używasz Gita, sklonuj repozytorium.

**2. Otwórz terminal w folderze projektu.** To folder, w którym jest plik `package.json`.

**3. Zainstaluj pakiety i przeglądarkę.** Drugie polecenie pobiera Chromium, z którego korzysta Playwright. Wystarczy zrobić to raz.

```
npm ci
npx playwright install chromium
```

**4. Uruchom przykład.** Aplikacja włączy się sama i sama się zamknie.

```
npm test
```

Na końcu zobaczysz `1 passed`. Projekt działa.

**5. Zrób pierwsze zadanie.** Otwórz [tasks/1-orders/README.md](tasks/1-orders/README.md), napisz test w pliku `orders.spec.ts` z tego samego folderu i uruchom:

```
npm run task orders
npm run check orders
```

## Zadania

| Zadanie | Czego uczy | Nazwa w poleceniach |
|---|---|---|
| [1. Zamówienie, którego ma nie być](tasks/1-orders/README.md) | Sprawdzanie braku elementu, gdy dane przychodzą z opóźnieniem | `orders` |
| [2. Zamknij pilne zgłoszenia](tasks/2-tickets/README.md) | Lista, która zmienia się po każdym kliknięciu | `tickets` |
| [3. Rezerwacja sali](tasks/3-booking/README.md) | Reguły formularza i wartości przy granicy | `booking` |
| [4. Koszyk z nieznanym błędem](tasks/4-cart/README.md) | Szukanie błędu bez wskazówki, gdzie jest | `cart` |

W każdym folderze są wymagania, podpowiedzi i plik na Twój test. Rozwiązania mają osobny folder `solutions`. Nie zaglądaj też do kodu w folderze `app`, bo widać w nim celowe błędy.

## Polecenia

| Polecenie | Co robi |
|---|---|
| `npm test` | Uruchamia przykład z folderu `example` |
| `npm run app` | Uruchamia aplikację, żeby obejrzeć ją w przeglądarce. Terminal poda dwa adresy, po jednym dla każdej wersji. Na stronie nie ma informacji o wersji. Kończysz klawiszami Ctrl+C |
| `npm run task orders` | Uruchamia Twój test na poprawnej wersji aplikacji |
| `npm run check orders` | Uruchamia Twój test na obu wersjach i mówi, czy wykrywa błąd |
| `npm run ui` | Otwiera tryb UI. Widać w nim każdy krok testu i stan strony |
| `npm run report` | Otwiera raport z ostatniego uruchomienia. Kończysz klawiszami Ctrl+C |
| `npm run solutions` | Sprawdza, czy rozwiązania wykrywają celowe błędy. Nie pokazuje ich kodu |

## Jak czytać wynik

Playwright pisze po angielsku. Najważniejsze są trzy słowa:

- `passed`: test przeszedł. Wszystkie jego asercje się zgadzają.
- `failed`: test znalazł różnicę albo nie mógł wykonać kroku. Powód jest pod nazwą testu.
- `skipped`: test pominięty. Tak wyglądają zadania, których jeszcze nie robisz. To nie jest zaliczenie.

Zobacz czerwony wynik na przykładzie. W pliku `example/example.spec.ts` zmień w ostatniej asercji tekst na `'Zamówienia'` i uruchom `npm test`. Po około 5 sekundach zobaczysz:

```
Error: expect(locator).toHaveText(expected) failed

Locator:  getByRole('heading', { level: 1 })
Expected: "Zamówienia"
Received: "Zamówienia do wysłania"
Timeout:  5000ms
```

- `Locator` mówi, którego elementu szukał test.
- `Expected` to wartość z testu, a `Received` to wartość ze strony.
- `Timeout` to czas, przez który Playwright powtarzał sprawdzenie.

Niżej jest fragment kodu, w którym znak `>` wskazuje linię z błędem. Przebieg krok po kroku otworzysz przez `npm run report`. Na koniec cofnij zmianę w przykładzie.

Polecenie `npm run check` uruchamia test dwa razy i kończy się jednym zdaniem:

| Wynik | Co to znaczy |
|---|---|
| Zielony na poprawnej wersji, czerwony na wersji z błędem | Test wykrywa błąd. Czerwony wynik w drugiej części jest tu oczekiwany. Przeczytaj, które wymaganie łamie aplikacja |
| Test jest zielony także na wersji z błędem | Test nie sprawdza tego, co się zepsuło. Porównaj asercje z wymaganiami |
| Test jest czerwony na poprawnej wersji | Problem jest w teście: w kroku, lokalizatorze albo oczekiwanej wartości |
| To zadanie czeka na Twój test | W pliku nadal jest `test.fixme` |
| Testy się nie uruchomiły | Najczęściej literówka w kodzie. Wyżej jest numer linii |

## Najczęstsze problemy

**`node` albo `npm` nie jest rozpoznawane.** Zainstaluj Node.js i otwórz terminal od nowa.

**PowerShell pisze, że uruchamianie skryptów jest wyłączone.** Użyj zwykłego wiersza polecenia (cmd) albo wpisuj `npm.cmd` zamiast `npm` i `npx.cmd` zamiast `npx`.

**`Executable doesn't exist`.** Brakuje przeglądarki. Uruchom `npx playwright install chromium`.

**Przeglądarka nie startuje na Linuksie i brakuje jej bibliotek.** Uruchom `npx playwright install --with-deps chromium`. Polecenie poprosi o hasło administratora.

**`Port ... jest zajęty` albo `is already used`.** Aplikacja korzysta z portów 3210, 3211 i 3212. Zamknij program, który używa tego portu. Najczęściej to drugie okno z `npm run app`.

**Testy widzą obcą stronę albo wynik nie ma sensu.** Gdy port 3210 zajmuje inny program, Playwright może uznać go za aplikację do ćwiczeń i wynik będzie mylący. Zamknij `npm run app`, a potem otwórz w przeglądarce http://127.0.0.1:3210. Strona nie powinna się otworzyć. Jeśli coś widać, zamknij program, który używa tego portu.

**`strict mode violation`.** Lokalizator pasuje do kilku elementów. Zawęź go, na przykład do jednej listy albo do jednego tekstu.

**`skipped` zamiast wyniku.** W pliku zadania nadal jest `test.fixme`. Zmień go na `test`.

**Test jest zielony, zanim cokolwiek sprawdzi.** Przed każdym `expect(...)` dla strony albo lokalizatora i przed każdą akcją musi być `await`. Potem uruchom `npm run check`.

## Co jest w projekcie

| Folder lub plik | Zawartość |
|---|---|
| `example` | Przykładowy test z komentarzami |
| `tasks` | Zadania i miejsce na Twoje testy |
| `solutions` | Rozwiązania z omówieniem |
| `app` | Aplikacja do ćwiczeń, jej serwer i testy |
| `scripts` | Kod poleceń `task`, `check` i `solutions` |
| `playwright.config.ts` | Konfiguracja Playwrighta z komentarzami |

Jeśli wyślesz własną kopię na GitHub, plik `.github/workflows/tests.yml` uruchomi tam `npm run verify`: kontrolę typów, przykład, testy aplikacji i sprawdzenie rozwiązań. Twoich zadań tam nie ma, więc nieskończony test niczego nie zatrzyma.

## Co dalej

- [Jak zacząć automatyzować testy?](https://rwasik.pl/jak-zaczac-automatyzowac-testy)
- [Testy automatyczne NIE wykrywają błędów](https://rwasik.pl/testy-automatyczne-nie-wykrywaja-bledow)
- [AI + Playwright? Najpierw ogarnij fundamenty](https://rwasik.pl/ai-playwright-najpierw-ogarnij-fundamenty)
- [Setki testów, zero sensu - pułapka AI w Playwrightcie](https://rwasik.pl/setki-testow-zero-sensu-pulapka-ai-w-playwrightcie)
- [Mini-kurs Playwright + AI](https://playwright.rwasik.pl)
- [Dokumentacja Playwrighta](https://playwright.dev/docs/intro) (po angielsku)

## Licencja

[MIT](LICENSE). Możesz używać tego zestawu, zmieniać go i udostępniać, także komercyjnie. Zachowaj plik z licencją i informację o autorze.
