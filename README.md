# Blocky - nie daj się rozproszyć

Proste rozszerzenie do Google Chrome (Manifest V3), które ukrywa zakładkę **Shorts** oraz sekcje z filmami Shorts na stronie `youtube.com` (w tym `www.youtube.com` i `m.youtube.com`).

## Co jest ukrywane

- pozycja **Shorts** w lewym menu bocznym (guide),
- pozycja **Shorts** w zwiniętym menu bocznym (mini-guide),
- zakładka **Shorts** na stronach kanałów,
- półki i wyniki wyszukiwania z Shorts (m.in. `ytd-rich-shelf-renderer[is-shorts]`, `ytd-reel-shelf-renderer`, elementy z linkami `/shorts/`),
- zakładka **Shorts** na dolnym pasku nawigacji wersji mobilnej (pivot bar),
- dynamicznie renderowane elementy i filtry z etykietą „Shorts” (fallback w `content.js` z użyciem `MutationObserver` i nasłuchiwania `yt-navigate-finish`).

## Przełączniki w oknie rozszerzenia

1. Kliknij ikonę rozszerzenia **Blocky** na pasku narzędzi Chrome (jeśli jej nie widać, kliknij ikonę puzzli i przypnij Blocky).
2. Możesz włączać i wyłączać niezależnie dwie opcje:
   - **Blokuj proponowane filmy** – ukrywa listę proponowanych obok i pod odtwarzaczem w węższym układzie, nie ruszając listy odtwarzania ani czatu na żywo. Strona główna `youtube.com` i inne podstrony działają normalnie.
   - **Ukryj komentarze** – ukrywa sekcję komentarzy pod odtwarzanym filmem (oraz panel komentarzy), nie ruszając opisu filmu ani czatu na żywo.
3. Obie zmiany działają na żywo bez przeładowywania strony i są zapisywane w `chrome.storage.sync`.

## Instalacja (lokalnie)

1. Otwórz w Google Chrome adres: `chrome://extensions`
2. Włącz **Tryb dewelopera** (przełącznik w prawym górnym rogu).
3. Kliknij **Załaduj rozpakowane**.
4. Wybierz folder z pobranym i rozpakowanym repozytorium na komputerze
5. Odśwież kartę z `youtube.com`.

Po aktualizacji plików rozszerzenia kliknij ikonę odświeżania na karcie **Blocky** w `chrome://extensions`, a następnie odśwież otwarte karty YouTube.

## Struktura projektu

- `manifest.json` – konfiguracja rozszerzenia (Manifest V3)
- `content.css` – reguły CSS ukrywające elementy Shorts od `document_start`, proponowane filmy oraz komentarze po włączeniu odpowiednich przełączników
- `content.js` – skrypt pomocniczy dla dynamicznie dodawanych zakładek Shorts i synchronizacji ustawień z `chrome.storage.sync`
- `popup.html`, `popup.css`, `popup.js` – okno popup z przełącznikami „Blokuj proponowane filmy” i „Ukryj komentarze”
- `icons/` – ikony rozszerzenia (16×16, 48×48, 128×128)

