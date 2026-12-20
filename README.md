# Okrepčevalnica Grega Žar

Spletna stran okrepčevalnice, narejena z Reactom in Vite.

## Zagon

```bash
npm install
```

V prvem terminalu zaženi JSON Server (REST API na `http://localhost:3001`):

```bash
npm run api
```

V drugem terminalu zaženi React aplikacijo (Vite):

```bash
npm run dev
```

## Ukazi

- `npm run dev` — razvojni strežnik
- `npm run api` — JSON Server z API-jem iz `db.json` na portu 3001
- `npm run build` — produkcijska gradnja v mapo `dist`
- `npm run preview` — predogled produkcijske gradnje
- `npm run lint` — preverjanje kode

## Strani

- `/index.html` — domov
- `/dejavnost.html` — dejavnost in dnevna ponudba
- `/ponudba.html` — ponudba z iskanjem, filtri in sortiranjem
- `/ponudba/:id` — podrobnosti posamezne storitve
- `/informacije.html` — odpiralni čas, lokacija in kalkulator čakanja
- `/kontakt.html` — kontaktni podatki in obrazec
- neznane poti — stran 404
