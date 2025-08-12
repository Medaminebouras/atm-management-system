const express = require('express');
const app = express();
const port = 3000;
app.get('/', (req, res) => {
  res.send('Welcome to the ATM App!');
});
app.listen(port, () => {
  console.log(`ATM app listening at http://localhost:${port}`);
});
