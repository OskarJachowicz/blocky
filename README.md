<div align="center">

<img src="icons/icon128.png" alt="Logo Blocky" width="72" height="72" />

<h1>Blocky - nie daj się rozproszyć</h1>

Proste rozszerzenie do Google Chrome (Manifest V3), które ukrywa zakładkę **Shorts** oraz sekcje z filmami Shorts na stronie `youtube.com` (w tym `www.youtube.com` i `m.youtube.com`).

![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-4285F4?style=flat-square&logo=googlechrome&logoColor=white)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-brightgreen?style=flat-square)
![Version](https://img.shields.io/badge/Version-1.2.0-FF0000?style=flat-square)

</div>

---

## 🚫 Co jest ukrywane

- pozycja **Shorts** w lewym menu bocznym (guide),
- pozycja **Shorts** w zwiniętym menu bocznym (mini-guide),
- zakładka **Shorts** na stronach kanałów,
- półki i wyniki wyszukiwania z Shorts (m.in. `ytd-rich-shelf-renderer[is-shorts]`, `ytd-reel-shelf-renderer`, elementy z linkami `/shorts/`),
- zakładka **Shorts** na dolnym pasku nawigacji wersji mobilnej (pivot bar),
- dynamicznie renderowane elementy i filtry z etykietą „Shorts” (fallback w `content.js` z użyciem `MutationObserver` i nasłuchiwania `yt-navigate-finish`).

---

## 🎛️ Przełączniki w oknie rozszerzenia

Kliknij ikonę rozszerzenia **Blocky** na pasku narzędzi Chrome (jeśli jej nie widać, kliknij ikonę puzzli i przypnij Blocky). Możesz włączać i wyłączać niezależnie dwie opcje:

| Przełącznik | Działanie |
| :--- | :--- |
| **Blokuj proponowane filmy** | Ukrywa listę proponowanych obok i pod odtwarzaczem w węższym układzie, nie ruszając listy odtwarzania ani czatu na żywo. Strona główna `youtube.com` i inne podstrony działają normalnie. |
| **Ukryj komentarze** | Ukrywa sekcję komentarzy pod odtwarzanym filmem (oraz panel komentarzy), nie ruszając opisu filmu ani czatu na żywo. |

> [!NOTE]
> Obie zmiany działają na żywo bez przeładowywania strony i są zapisywane w `chrome.storage.sync`.

---

## 🚀 Instalacja (lokalnie)

1. Otwórz w Google Chrome adres: `chrome://extensions`
2. Włącz **Tryb dewelopera** (przełącznik w prawym górnym rogu).
3. Kliknij **Załaduj rozpakowane**.
4. Wybierz folder z pobranym i rozpakowanym repozytorium na komputerze
5. Odśwież kartę z `youtube.com`.

> [!TIP]
> Po aktualizacji plików rozszerzenia kliknij ikonę odświeżania na karcie **Blocky** w `chrome://extensions`, a następnie odśwież otwarte karty YouTube.

---

## 📁 Struktura projektu

| Plik / folder | Opis |
| :--- | :--- |
| `manifest.json` | konfiguracja rozszerzenia (Manifest V3) |
| `content.css` | reguły CSS ukrywające elementy Shorts od `document_start`, proponowane filmy oraz komentarze po włączeniu odpowiednich przełączników |
| `content.js` | skrypt pomocniczy dla dynamicznie dodawanych zakładek Shorts i synchronizacji ustawień z `chrome.storage.sync` |
| `popup.html`, `popup.css`, `popup.js` | okno popup z przełącznikami „Blokuj proponowane filmy” i „Ukryj komentarze” |
| `icons/` | ikony rozszerzenia (16×16, 48×48, 128×128) |
