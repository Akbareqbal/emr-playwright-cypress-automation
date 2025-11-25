[README.md](https://github.com/user-attachments/files/23750741/README.md)
# EMR Sample – Playwright + Cypress + SQL

Deployable EMR demo with Node/Express + SQLite, Playwright and Cypress UI tests, and simple SQL checks.

## Run
Docker:
```bash
docker compose up --build
```

Local:
```bash
cd backend && npm install && npm start
```

## Playwright
```bash
cd tests/playwright
npm install
npx playwright install --with-deps
npx playwright test
```

## Cypress
```bash
cd tests/cypress
npm install
npx cypress run   # or npx cypress open
```
