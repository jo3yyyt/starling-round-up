# Starling Round-Up Savings

A web application built with React and Node.js that calculates spare change from transactions and simulates transferring weekly round-ups into a savings goal.

## Features
- Displays account balance and recent transactions.
- Calculates round-ups for outgoing transactions.
- Displays the total weekly round-up amount.
- Simulates transferring savings into a savings goal.
- Prevents duplicate transfers within the current server session.

## Technologies
- JavaScript
- React and Vite
- Node.js and Express
- CSS
- REST API

## How to Run

**Backend:**
```bash
cd backend
npm install
node server.js
```

**Frontend (open a second terminal):**
```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite.

## Example

| Transaction | Round-up |
|---|---:|
| Tesco (£4.35) | £0.65 |
| Coffee Shop (£5.20) | £0.80 |
| Transport (£0.87) | £0.13 |
| **Total** | **£1.58** |

## Note
This project uses mock account and transaction data because a Starling developer account was unavailable during development. Savings transfers are simulated and no real money is transferred.

The mock data is stored in memory and resets when the backend restarts.