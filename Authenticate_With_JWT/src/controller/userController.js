// dependencies
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
var jwt = require('jsonwebtoken');
// schema
const userSchema = require('../models/userSchema.js');
const User = mongoose.model('User', userSchema);

const singupHandle = async (req, res) => {
  try {
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    const newUser = new User({
      name: req.body.name,
      username: req.body.username,
      password: hashedPassword,
    });
    await newUser.save();
    return res.status(201).json({
      message: 'Signup was successfully',
    });
  } catch (err) {
    res.status(500).json({
      error: `Signup failed and error: ${err.message}`,
    });
  }
};

const loginHandle = async (req, res) => {
  try {
    const user = await User.find({ username: req.body.username });

    if (user && user.length > 0) {
      const isValidPassword = await bcrypt.compare(
        req.body.password,
        user[0].password
      );

      if (isValidPassword) {
        // generate token
        const token = jwt.sign(
          {
            username: user[0].username,
          },
          process.env.JWT_SECRET,
          {
            expiresIn: '1h',
          }
        );

        return res.status(200).json({
          access_token: token,
          message: 'Login successful',
        });
      }
    }

    // if no user found or password invalid
    res.status(401).json({
      error: 'Authentication failed',
    });
  } catch (error) {
    console.error('Login error:', error.message);
    res.status(500).json({
      message: 'Internal server error user',
      error: error.message
    });
  }
};


module.exports = { singupHandle, loginHandle };
