import express from "express";
import path from 'path';
const __dirname = path.resolve();

const app = express();
app.use(express.static(path.join(__dirname, 'dist')));
app.get('/', function (req, res) {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(9000);