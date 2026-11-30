# Laboration 3 – Skapa en webbapplikation med Vue.js

Webbapplikationen beskriver ett bokintresse, presenterar tankar kring Vue.js och hanterar CRUD-operationer för böcker.

Applikationen är byggd med Vue.js och konsumerar ett separat [backend-API](https://github.com/izab2500/fullstack-webb-labb-2_2).

## Funktioner

- Visa sparade böcker.
- Lägga till nya böcker.
- Visa information om en enskild bok.
- Uppdatera befintliga böcker.
- Radera böcker.
- Validering och felhantering i både frontend och backend.
- Responsiv design för olika skärmstorlekar.

## Webbapplikationens vyer

Applikationen består av fem sidor/vyer:

### Home

Startsidan har en bannerbild i hero-sektionen och presenterar ett bokintresse.

### About

Informationssidan beskriver mina tankar och erfarenheter av Vue.js, bland annat vad som fungerade bra, vilka utmaningar jag stötte på och om jag skulle använda Vue.js igen.

### Books

Visar alla sparade böcker som kort.

Från denna vy går det att:

- Navigera till formuläret för att lägga till en ny bok.
- Visa information om en bok.
- Uppdatera en befintlig bok.
- Radera en bok.

### Book Form

Formuläret används för att lägga till en ny bok eller uppdatera en befintlig bok.

Samma formulär används för båda operationerna beroende på vilken vy användaren navigerar till.

### Book Details

Detaljvyn visar information om en enskild bok: titel, författare, publiceringsår och lässtatus.

## Validering och felhantering

Data valideras både i frontend och backend.

I frontend används formulärvalidering för att kontrollera att obligatoriska fält är ifyllda och att informationen har rätt format. Motsvarande valideringsregler finns även i backend.

Vid valideringsfel eller API-fel visas felmeddelanden för användaren.

## Kommunikation med backend-API

Frontend kommunicerar med ett separat REST API som är utvecklat med FastAPI.

Kommunikationen sker med JavaScript Fetch API och följande HTTP-metoder används:

| HTTP-metod | Funktion |
|---|---|
| GET    | Hämta alla böcker eller en enskild bok |
| POST   | Lägga till en ny bok |
| PUT    | Uppdatera en befintlig bok |
| DELETE | Radera en befintlig bok |

## Tekniker

- Vue.js 3
- JavaScript
- Vue Router
- HTML
- CSS
- Fetch API
- FastAPI (backend)

## Installation och uppstart

Följ stegen nedan för att klona repot och starta frontendapplikationen lokalt.

### 1. Klona repot

Öppna en terminal och kör:

```bash
git clone https://github.com/izab2500/fullstack-webb-labb-3
```

Gå sedan till projektmappen:

```bash
cd labb-3
```

### 2. Installera beroenden

Installera projektets beroenden med npm:

```bash
npm install
```

### 3. Starta frontend-applikationen

Starta utvecklingsservern:

```bash
npm run dev
```

Öppna adressen i webbläsaren för att använda webbapplikationen.

### 4. Starta backend API:et

Frontend-applikationen behöver att [backend API:et](https://github.com/izab2500/fullstack-webb-labb-2_2) är igång för att kunna hämta och hantera böcker.

## Videodemonstration

[Labb 3 - videodemonstration](https://youtu.be/DA8pkby2fx0)