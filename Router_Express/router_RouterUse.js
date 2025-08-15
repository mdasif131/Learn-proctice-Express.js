const express = require('express');

const router_Route = express.Router();

router_Route
  .route('/user')
  .all((req, res, next) => {
    console.log('I am logging something');
    next();
  })
  .get((req, res) => {
    res.send('GET');
  })
  .post((req, res) => {
    res.send('PUT');
  })
  .put((req, res) => {
    res.send('PUT');
  })
  .delete((req, res) => {
    res.send('DELETE');
  });

module.exports = router_Route;
