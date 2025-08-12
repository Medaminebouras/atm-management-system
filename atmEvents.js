const EventEmitter = require('events');
const atmEvents = new EventEmitter();
const { checkBalance, deposit, withdraw, getTransactions } = require('./operations.js');

atmEvents.on('checkBalance', (user) => {
    console.log(`Your current balance is: $${checkBalance(user)}`);
});
atmEvents.on('deposit', (user, amount) => {
  try {
    deposit(user, amount);
    console.log(`Successfully deposited $${amount}. New balance: $${user.balance}`);
  } catch (e) {
    console.log('Deposit error:', e.message);
  }
});

atmEvents.on('withdraw', (user, amount) => {
try{
    withdraw(user, amount);
    console.log(`Successfully withdrew $${amount}. New balance: $${user.balance}`);
  } catch (e) {
    console.log('Withdrawal error:', e.message);
  }
}
);
atmEvents.on('viewTransactions', (user) => {
  const txs = getTransactions(user);
  if (txs.length === 0) {
    console.log('No transactions found.');
  } else {
    console.log('Transaction history:');
    txs.forEach(tx => {
      console.log(`${tx.date}: ${tx.type} $${tx.amount}`);
    });
  }
});

module.exports = atmEvents;