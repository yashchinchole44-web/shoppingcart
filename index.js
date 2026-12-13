const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

dotenv.config();

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN || false }));
app.disable('x-powered-by');
app.use(express.json());

app.get('/', (req, res) => {
  res.send('shoping backend is running');
});
// app.use('/api/auth', require('./routes/authRoutes'));


const PORT = process.env.PORT || 5000;


const startServer = async () => {
  try {
    // await connectDB();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error(`Server failed to start: ${error.message}`);
    process.exit(1);
  }
};