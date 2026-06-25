const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/ticketDB')
  .then(() => console.log('MongoDB connected...'))
  .catch(err => console.log(err));

// Routes
const ticketroute = require('./routes/TicketRoutes');
app.use('/api/tickets', ticketroute);

// Server
app.listen(5000, () => {
  console.log('Server is running on port 5000');
});

