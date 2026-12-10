# 📱 TechRatunek Lubartów

Responsywna aplikacja internetowa wymyślonego serwisu napraw telefonów w Lubartowie, przepisana z czystego HTML/CSS/JS na React (Vite) z automatycznym wdrażaniem przez GitHub Actions. Prezentuje ofertę usług, orientacyjny cennik z kalkulatorem wyceny, sekcję FAQ oraz formularz zgłoszenia naprawy z walidacją.

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-2088FF?logo=githubactions&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?logo=github&logoColor=white)

## 🌐 Linki

- **Strona online (GitHub Pages):** 👉 [hvbertg.github.io/techratunek-lubartow](https://hvbertg.github.io/techratunek-lubartow/)
- **Repozytorium GitHub:** 👉 [github.com/hvbertg/techratunek-lubartow](https://github.com/hvbertg/techratunek-lubartow)

## ✨ Funkcjonalności

- **Podział na komponenty React** - interfejs zbudowany w JSX z przekazywaniem danych przez `props`
- **Menu mobilne** - rozwijana nawigacja na mniejszych ekranach (`useState`)
- **Tryb jasny / ciemny** - przełącznik motywu oparty o zmienne CSS i stan w React
- **Kalkulator szacunkowego kosztu** - dynamiczne sumowanie wybranych usług, zsynchronizowane z formularzem zgłoszenia (`useState`)
- **Rozwijane FAQ** - interaktywna lista najczęstszych pytań i odpowiedzi (`useState`)
- **Zależne listy i walidacja formularza** - dynamiczny wybór modeli po wskazaniu marki oraz sprawdzanie poprawności imienia, numeru telefonu i opisu usterki
- **Automatyczne wdrażanie (CI/CD)** - budowanie i publikacja na GitHub Pages po każdym `git push` na gałąź `main`

## 🛠️ Wykorzystane technologie

| Technologia | Zastosowanie |
|---|---|
| **React (JSX)** | podział strony na 8 komponentów, zarządzanie stanem (`useState`), obsługa zdarzeń i przekazywanie danych (`props`) |
| **Vite + Node.js / npm** | konfiguracja projektu, lokalny serwer deweloperski i budowanie wersji produkcyjnej |
| **JavaScript** | logika komponentów, filtrowanie danych i walidacja formularza |
| **HTML5 & CSS3** | semantyczna struktura, Flexbox, zmienne CSS, media queries, efekty `:hover`, tryb ciemny |
| **Git & GitHub** | kontrola wersji i historia commitów |
| **GitHub Actions & Pages** | automatyczne budowanie (`npm run build`) i wdrażanie strony po `git push` |

## 🚀 Uruchomienie projektu lokalnie

Wymagany jest zainstalowany **Node.js** (wraz z **npm**).

```bash
# 1. Sklonuj repozytorium i przejdź do folderu projektu
git clone https://github.com/hvbertg/techratunek-lubartow.git
cd techratunek-lubartow

# 2. Zainstaluj zależności
npm install

# 3. Uruchom serwer deweloperski
npm run dev
```

Po uruchomieniu otwórz w przeglądarce adres wyświetlony w terminalu (domyślnie `http://localhost:5173/techratunek-lubartow/`).

Budowanie wersji produkcyjnej do folderu `dist`:

```bash
npm run build
```

## 📁 Struktura projektu

```text
techratunek-lubartow/
├── .github/
│   └── workflows/
│       └── deploy.yml              # workflow GitHub Actions (build i deploy)
├── public/
│   └── zdjecia/                    # obrazy wykorzystane na stronie
│       ├── zdjecie1.jpg
│       └── zdjecie2.avif
├── src/
│   ├── components/
│   │   ├── CennikKalkulator.jsx    # cennik i kalkulator wyceny
│   │   ├── Faq.jsx                 # rozwijane pytania FAQ
│   │   ├── FormularzNaprawy.jsx    # formularz zgłoszeniowy z walidacją
│   │   ├── Naglowek.jsx            # nawigacja, menu mobilne i zmiana motywu
│   │   ├── ONas.jsx                # sekcja z zaletami serwisu
│   │   ├── SekcjaPowitalna.jsx     # sekcja powitalna (hero)
│   │   ├── Stopka.jsx              # dane kontaktowe i link do mapy
│   │   └── Uslugi.jsx              # karty głównych usług serwisowych
│   ├── App.jsx                     # główny komponent i współdzielony stan
│   ├── dane.js                     # dane usług, cennika, FAQ i modeli
│   ├── index.css                   # style, responsywność, tryb ciemny
│   └── main.jsx                    # punkt wejścia aplikacji React
├── .gitignore
├── index.html                      # plik startowy HTML
├── package-lock.json
├── package.json                    # konfiguracja npm i zależności
├── README.md
└── vite.config.js                  # konfiguracja Vite (parametr base)
```

## 📝 O projekcie

Projekt edukacyjny wykonany jako praca domowa z Aplikacji Internetowych.  
Nazwa firmy, adres, telefon i e-mail są fikcyjne.

## 👤 Autor

[hvbertg](https://github.com/hvbertg)