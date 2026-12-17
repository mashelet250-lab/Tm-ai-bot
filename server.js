const express = require('express');
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send('TM AI yi pfuriwile!');
});

app.post('/webhook', (req, res) => {
  res.send('Hi! Ndzi TM AI ya Thabang! U njhani?');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('TM AI yi tirha ka ' + PORT);
});
