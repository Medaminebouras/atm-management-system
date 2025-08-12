const { readUsers, writeUsers } = require('./data.js');

function generateAccountID(users) {
  const lastUser = users[users.length - 1];
  if (!lastUser) return 'ACC1001';
  const lastIDNum = parseInt(lastUser.accountID.slice(3), 10);
  return 'ACC' + (lastIDNum + 1);
}

function generatePin() {
  return ('' + Math.floor(1000 + Math.random() * 9000));
}

function addUser(name) {
  const users = readUsers();
  const accountID = generateAccountID(users);
  const pin = generatePin();
  const newUser = {
    accountID,
    name,
    pin,
    balance: 0,
    transactions: []
  };
  users.push(newUser);
  writeUsers(users);
  return newUser;
}

function authenticate(accountID, pin) {
  const users = readUsers();
  const user = users.find(u => u.accountID === accountID && u.pin === pin);
  return user || null;
}

module.exports = { addUser, authenticate };
