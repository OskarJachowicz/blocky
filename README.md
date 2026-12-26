# Blocky – YouTube Shorts Hider

Proste rozszerzenie do Google Chrome (Manifest V3), które ukrywa zakładkę **Shorts** oraz sekcje z filmami Shorts na stronie `youtube.com` (w tym `www.youtube.com` i `m.youtube.com`).

## Co jest ukrywane

- pozycja **Shorts** w lewym menu bocznym (guide),
- pozycja **Shorts** w zwiniętym menu bocznym (mini-guide),
- zakładka **Shorts** na stronach kanałów,
- półki i wyniki wyszukiwania z Shorts (m.in. `ytd-rich-shelf-renderer[is-shorts]`, `ytd-reel-shelf-renderer`, elementy z linkami `/shorts/`),
- zakładka **Shorts** na dolnym pasku nawigacji wersji mobilnej (pivot bar),
- dynamicznie renderowane elementy i filtry z etykietą „Shorts” (fallback w `content.js` z użyciem `MutationObserver` i nasłuchiwania `yt-navigate-finish`).

## Instalacja (lokalnie)

1. Otwórz w Google Chrome adres: `chrome://extensions`
2. Włącz **Tryb dewelopera** (przełącznik w prawym górnym rogu).
3. Kliknij **Załaduj rozpakowane**.
4. Wybierz folder repozytorium: `d:\blocky`.
5. Odśwież kartę z `youtube.com`.

## Struktura projektu

- `manifest.json` – konfiguracja rozszerzenia (Manifest V3)
- `content.css` – reguły CSS ukrywające elementy Shorts od `document_start`
- `content.js` – skrypt pomocniczy dla dynamicznie dodawanych zakładek Shorts
- `icons/` – ikony rozszerzenia (16×16, 48×48, 128×128)

## Uwaga

YouTube regularnie zmienia strukturę HTML i nazwy komponentów, więc w przyszłości niektóre selektory w `content.css` lub `content.js` mogą wymagać aktualizacji.
