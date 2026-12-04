# Industrial IoT Dashboard

Autor: Kateryna Boiko

## 1. Charakteristika projektu

Projekt Industrial IoT Dashboard predstavuje webové rozhranie na monitorovanie a riadenie priemyselného zariadenia.

Systém simuluje činnosť vývojovej dosky ESP8266.

## 2. Implementované funkcie

- Monitorovanie teploty.
- Monitorovanie tlaku.
- Monitorovanie vibrácií.
- Monitorovanie spotreby energie.
- Simulácia senzorových údajov.
- Ovládanie hlavného motora.
- Ovládanie chladiaceho systému.
- Nastavenie rýchlosti motora.
- Graf histórie teploty.
- Upozornenia pri prekročení limitov.
- Zobrazenie údajov vo formáte JSON.
- Responzívny dizajn.

## 3. Použité technológie

- HTML5
- CSS3
- JavaScript
- Node.js
- Git
- GitHub
- Make
- GitHub Actions

## 4. Štruktúra projektu


Industrial-IoT-Dashboard/
├── data/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── tests/
│   └── tests.js
├── .github/
│   └── workflows/
│       └── ci.yml
├── Makefile
├── package.json
├── .gitignore
└── README.md


## 5. Inštalácia

Na spustenie projektu je potrebné nainštalovať:

- Visual Studio Code
- Git
- Node.js
- Make

## 6. Spustenie projektu

V termináli spustite:


make run


Webová stránka bude dostupná na:

http://localhost:8000

## 7. Príkazy Makefile

| Príkaz | Funkcia |
|---|---|
| make help | Zobrazenie príkazov |
| make run | Spustenie servera |
| make check | Kontrola syntaxe |
| make test | Spustenie testov |
| make build | Vytvorenie distribučnej verzie |
| make clean | Vymazanie vytvorených súborov |

## 8. Automatizované testovanie

Projekt obsahuje osem automatizovaných testov.

Testuje sa ovládanie motora, chladenie, rýchlosť, validácia vstupov, simulácia senzorov a spracovanie JSON údajov.

## 9. GitHub Actions

CI proces sa spúšťa pri udalostiach push a pull_request.

Automaticky vykonáva kontrolu zdrojového kódu, testovanie a zostavenie projektu.

## 10. Budúce prepojenie s ESP8266

Simulované údaje bude možné v budúcnosti nahradiť reálnymi údajmi zo senzorov pripojených k ESP8266.

Webové súbory budú uložené v súborovom systéme LittleFS.

Komunikácia bude realizovaná prostredníctvom HTTP požiadaviek a JSON údajov.

## 11. Snímka obrazovky

Sem bude vložená snímka obrazovky výsledného webového rozhrania.
Dashboard development in progress.