const { readUsers, writeUsers } = require('./data.js');

function updateUser(updatedUser) {
  const users = readUsers();
  const idx = users.findIndex(u => u.accountID === updatedUser.accountID);
  if (idx !== -1) {
    users[idx] = updatedUser;
    writeUsers(users);
  }
}

function checkBalance(user) {
  return user.balance;
}

function deposit(user, amount) {
  if (amount <= 0) {
    throw new Error('Deposit amount must be positive');
  }
  user.balance += amount;
  user.transactions.push({ type: 'deposit', amount, date: new Date().toISOString().slice(0, 10) });
  updateUser(user);
}

function withdraw(user, amount) {
  if (amount <= 0) throw new Error('Withdrawal amount must be positive');
  if (amount > user.balance) throw new Error('Insufficient balance');
  user.balance -= amount;
  user.transactions.push({ type: 'withdraw', amount, date: new Date().toISOString().slice(0, 10) });
  updateUser(user);
}

function getTransactions(user) {
  return user.transactions;
}

module.exports = { checkBalance, deposit, withdraw, getTransactions };
