const express = require('express');
// const handle = require('./handle');

const app = express();
// const admin = express();

// app.locals.title = 'My App'
// app.get('/', handle);

// admin.get('/dashboard', (req, res) => {
//   console.log(admin.mountpath)
//   res.send('welcome to admin dashboard')
// })
app.get('/', (req, res) => {
  res.send('Welcome to application home');
});
// app.use('/admin', admin)

// middleware
app.param('id', (req, res, next, id) => {
  const user = {
    userid: id,
    name: 'Bangladesh',
  };
  req.userDetails = user;
  next();
});
app.get('/user/:id', (req, res) => {
  console.log(req.userDetails);
  res.send(`Welcome to application users`);
});

//Templete engine create
app.set('view engine', 'ejs');
app.get('/about/mission', (req, res) => {
  res.render('pages/about')
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
