const express = require('express');
const app = express();
const port = 3000;

const colors = [
  "#FF6633", "#FF33FF", "#00B3E6", "#E6B333",
  "#3366E6", "#999966", "#99FF99"
];

let colorIndex = 0;

app.use(express.static('public'));

app.get('/color', (req, res) => {
  res.json({ color: colors[colorIndex] });
});

app.post('/color/next', (req, res) => {
  colorIndex = (colorIndex + 1) % colors.length;
  res.json({ color: colors[colorIndex] });
});

setInterval(() => {
  colorIndex = (colorIndex + 1) % colors.length;
}, 2000);

app.listen(port, () => {
  console.log(`Color cycling app listening at http://localhost:${port}`);
});
