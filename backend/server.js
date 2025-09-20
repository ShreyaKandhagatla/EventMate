const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');

const app = express();
app.use(cors());
app.use(express.json());

// Connect Database
connectDB();

// Routes
app.get('/', (req, res) => {
  res.send('EventMate backend running !!!');
});

const eventRoutes = require('./routes/eventRoutes');
app.use('/api/events', eventRoutes);

const bookingRoutes = require('./routes/bookingRoutes');
app.use('/api/bookings', bookingRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
