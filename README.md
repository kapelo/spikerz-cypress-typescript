# Spikerz Cypress Automation

TypeScript Cypress automation for the Spikerz Dev social account connection flow.

## Project Structure

The Cypress tests use a Page Object Model.

## What It Tests

The Cypress spec performs the requested flow:

1. Opens `https://demo.spikerz.com` with Dev UI basic auth.
2. Navigates to add social account page.
3. Selects YouTube and clicks connect (OAuth URL is intercepted and mocked).
4. Verifies the **Choose accounts to connect** popup and confirms account selection.
5. Verifies the **Confirm details** screen is displayed.

## Environment Variables

Copy `.env.example` into your shell environment or pass the values directly:

```bash
export URL="https://demo.spikerz.com"
export USERNAME="<>"
export PASSWORD="<>"
```

## Local Usage

```bash
npm install
npm run build
npm run cypress
```

Run the API locally:

```bash
npm run dev
```

Trigger the automation:

```bash
curl -X POST http://localhost:3000/run-automated-tests \
  -H "Content-Type: application/json" \
  -d '{"browser":"chrome"}'
```


## Docker Usage

Build the image:

```bash
docker build -t spik test .
```

Run the API container:

```bash
docker run --rm -p 3000:3000 spik test
```

Trigger the containerized automation:

```bash
curl -X POST http://localhost:3000/run-automated-tests \
  -H "Content-Type: application/json" \
  -d '{"browser":"chrome"}'
```

You can override credentials or runtime options per request:

```bash
curl -X POST http://localhost:3000/run-automated-tests \
  -H "Content-Type: application/json" \
  -d '{
    "baseUrl": "https://demo.spikerz.com",
    "devUsername": "<>",
    "devPassword": "<>",
    "browser": "chrome",
    "headed": false
  }'
```
