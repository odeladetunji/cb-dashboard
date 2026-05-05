# Caring Blocks KPI Dashboard

A local Node.js server that proxies the Caring Blocks API and serves
a live KPI dashboard. Every page refresh fetches fresh data.

## Requirements
- Node.js 16 or higher (https://nodejs.org)

## Setup

1. Unzip this folder
2. Open a terminal inside the folder
3. Install dependencies:

   npm install

4. Start the server:

   npm start

5. Open your browser at:

   http://localhost:8075

## Usage

- **Refresh the page** — data is re-fetched from the API on every load
- **Click ↻ Refresh** — re-fetches without a full page reload
- The dashboard auto-retries every 30 seconds if the API is unreachable

## Notes

- The API is IP-allowlisted, so this server must run on a machine
  that has access to kpi.caringblocks.motherhonestly.info
- To run on a different port: PORT=8080 npm start
