# ATM Management System

## Description
A simple command-line ATM system built with Node.js that supports user registration, authentication, and basic operations like balance checking, deposits, withdrawals, and viewing transaction history. User data is persisted in a JSON file. Event-driven architecture with Node.js `events` module.

## Setup & Run

1. Clone the repo
2. Run `npm install`
3. Run the app: `node index.js`
4. Follow CLI instructions to register or login.

## Files

- `users.json` - stores user accounts and transaction data.
- `data.js` - read/write file helpers.
- `auth.js` - user registration and authentication.
- `operations.js` - ATM operations logic.
- `atmEvents.js` - event emitter/listeners for actions.
- `index.js` - main CLI interface.

## Features

- Add new users with unique account ID and PIN.
- Login using accountID and PIN.
- Check balance, deposit, withdraw money.
- View transaction history.
- Events-driven logic with error handling.

