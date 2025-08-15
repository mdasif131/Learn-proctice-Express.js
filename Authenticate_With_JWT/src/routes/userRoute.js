// dependencies
const express = require('express');
const router = express.Router();

// constroller dependencies
const { singupHandle, loginHandle } = require('../controller/userController.js');

// middleware dependencies
const checkLogin = require('../middleware/chechLogin.js');


//all route
router.post('/signup', checkLogin, singupHandle);
router.post('/login', loginHandle);

 // protact route
router.get('/', checkLogin, (req, res) => {
  console.log(req.username);
  console.log(req.userId);
  res.status(200).json({
    status: 'sccess',
  });
});

module.exports = router;
