const express = require('express');
const app = express();

/*
* Syncronous Error Handling
 */
app.get('/', (req, res) => {
  for (let i = 0; i <= 10; i++){
    if (i === 5) {
      next('there was an error!');
    } else {
      res.write('a')
}
  }
  res.end()
});

//404 error handler
app.use((req, res, next) => {
  next('Requested urel was not found');
   
});

//custom error handling
app.use((err, req, res, next) => {
 if(res.headersSent) {
    return next('There was an error!');
 } else {
  if (err.message) {
    res.status(500).send(err.message);
  } else {
    res.status(500).send('There was an error!');
  }
  }
});
app.listen(4000, () => {
  console.log('server is runing http://localhost:4000');
});
