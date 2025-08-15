// dependencies
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
// route dependencies
const userRoute = require('./src/routes/userRoute.js');
const todoRoute = require('./src/routes/todoRoute.js')


// inasalization
dotenv.config()
const app = express();
const uri = process.env.MONGOOSE_SERVER;

// middleware
app.use(express.json());
app.use(cors())
// Database
mongoose.connect(uri).then(() => console.log('Connection Successfull')).catch(err => console.error(err.message || 'error'))

// All route application
app.use('/users', userRoute);
app.use('/todo', todoRoute)


// default error handler
app.use((err, req, res, next) => {
  if (res.headerSent) {
    return next(err);
  }
  res.status(500).json({ error: err.message });
});

const port = 3001;
app.listen(port, () => {
  console.log(`Express server running at http://localhost:${port}`);
});