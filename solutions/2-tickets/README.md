# Omówienie: zamknij pilne zgłoszenia

- Pętla idzie po tytułach. Tytuł nie zależy od miejsca na liście, więc każde kliknięcie trafia we właściwe zgłoszenie.
- Filtr `hasText` szuka fragmentu tekstu. Tutaj zawsze znajduje jedno zgłoszenie, bo tytuły się nie powtarzają i żaden nie zawiera się w innym.
- Asercja w pętli od razu porównuje kliknięte zgłoszenie z zamkniętym. Gdy aplikacja się pomyli, raport wskaże pierwsze złe zgłoszenie.
- Tablica w `toHaveText()` pilnuje także zgłoszeń, których test nie miał ruszać.

**Błąd w aplikacji:** przycisk przy zgłoszeniu "Brak dostępu do poczty" zamyka zgłoszenie "Nowy monitor". Liczba otwartych zgłoszeń się zgadza, więc test, który tylko liczy, tego nie zauważy.

**Częsta pomyłka:** pętla po wyniku metody `all()`. Zwraca ona lokalizatory pierwszego, drugiego i trzeciego pilnego zgłoszenia. Po zamknięciu pierwszego zostają dwa, więc numery wskazują już inne zgłoszenia, a ostatni nie wskazuje żadnego.

**Wniosek:** gdy akcja zmienia listę, wybieraj element po jego treści.
