const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

dotenv.config();

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN || false }));
app.disable('x-powered-by');
app.use(express.json());
const port = 3000
app.get('/', (req, res) => {
  res.send('shoping backend is running');
});
app.use('/api/auth', require('./routes/authRoutes'));


const PORT = process.env.PORT || 5000;


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})