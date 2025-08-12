const readlineSync = require('readline-sync');
const { addUser, authenticate } = require('./auth');
const atmEvents = require('./atmEvents');

async function main() {
  console.log('Welcome to the ATM Management System');

  while (true) {
    const choice = readlineSync.question('\nChoose an option:\n1. Login\n2. Register\n3. Exit\n> ');

    if (choice === '1') {
      const accountID = readlineSync.question('Enter your account ID: ');
      const pin = readlineSync.question('Enter your 4-digit PIN: ', { hideEchoBack: true });
      const user = authenticate(accountID, pin);

      if (!user) {
        console.log('Invalid credentials, try again.');
        continue;
      }
      console.log(`\nWelcome back, ${user.name}!`);

      while (true) {
        const action = readlineSync.question('\nSelect operation:\n1. Check Balance\n2. Deposit\n3. Withdraw\n4. View Transactions\n5. Logout\n> ');

        if (action === '1') {
          atmEvents.emit('checkBalance', user);
        } else if (action === '2') {
          const amount = Number(readlineSync.question('Enter amount to deposit: '));
          atmEvents.emit('deposit', user, amount);
        } else if (action === '3') {
          const amount = Number(readlineSync.question('Enter amount to withdraw: '));
          atmEvents.emit('withdraw', user, amount);
        } else if (action === '4') {
          atmEvents.emit('viewTransactions', user);
        } else if (action === '5') {
          console.log('Logging out...');
          break;
        } else {
          console.log('Invalid option, please try again.');
        }
      }

    } else if (choice === '2') {
      const name = readlineSync.question('Enter your name: ');
      const newUser = addUser(name);
      console.log(`User created! Your account ID: ${newUser.accountID}, PIN: ${newUser.pin}`);
    } else if (choice === '3') {
      console.log('Thank you for using ATM System. Goodbye!');
      break;
    } else {
      console.log('Invalid option, please choose again.');
    }
  }
}

main();
