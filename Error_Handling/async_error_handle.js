const express = require('express');
const fs = require('fs');
const app = express();
/*
 * asyncronous Error Handling
 */

app.get('/', [
  (req, res, next) => {
    fs.readFile('/file-does-not-exist', 'uft-8', (err, data) => {
      console.log(data);
      next(err);
     
    });
  },
  (req, res, next) => {
    console.log(data.property);
  }
]);

// app.get('/', (req, res, next) => {
//   setTimeout(() => {
//     try {
//       console.log(a)
//     } catch (err) {
//       next(err)
//     }
//   },100)
// })
 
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
app.listen(5000, () => {
  console.log('server is running http://localhost:5000');
});