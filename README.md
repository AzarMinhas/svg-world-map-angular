# SVG World Map (Angular)

An interactive world map built with Angular and an inline SVG. Selecting a country looks up information about it from the World Bank's public Country API.

## Features

- Interactive SVG world map rendered in an Angular component
- Country lookups through an injectable service using Angular's `HttpClient` against the World Bank API (no API key required)
- Unit tests for the component and service (Karma/Jasmine)
- ![World map](<img width="1920" height="947" alt="world-map" src="https://github.com/user-attachments/assets/be4ee981-a34c-49f5-9172-7695b7346b64" />)
- 


## Tech Stack

- Angular 20, TypeScript
- RxJS and `HttpClient`
- SVG
- Karma/Jasmine

## Project Structure

- `src/app/world-map/` is the map component (template, styles, logic)
- `src/app/services/country-api.ts` is the service that calls the World Bank API
- `world-map.svg` is the source map graphic

## Running Locally

Requires Node.js 20 or later.

```bash
npm ci
npm start
```

Then open `http://localhost:4200/`.

## Running Tests

```bash
npm test
```

## Data Source

Country data comes from the [World Bank Country API](https://api.worldbank.org/v2/country).

## Author

Azar Minhas
