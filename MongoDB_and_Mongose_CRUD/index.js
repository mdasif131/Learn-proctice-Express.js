const express = require('express');
const mongoose = require('mongoose');
const todohandler = require('./routeHandler/todoHandler')

// express app initialization
const app = express();
// middleware to parse JSON bodies
app.use(express.json());

// database connection with mongoose
mongoose
  .connect('mongodb://127.0.0.1:27017/todos')
  .then(() => console.log('connection successful'))
  .catch(err => console.error('connection error:', err.message));


// application routes
app.use('/todo', todohandler)

// default error handler
function errorHandler(err, req, res, next) {
  if (res.headerSent) {
    return next(err);
  }
  res.status(500).json({ error: err || 'Somthing went wrong!' });
}
app.use(errorHandler)
app.listen(3000, () => {
  console.log('Server is running on port: http://localhost:3000');
});
