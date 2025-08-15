const express = require('express')
const app = express();
app.use(express.json())

const adminRoute = express.Router();
adminRoute.get('/dashboard', (req, res) => {
  console.log(req.baseUrl)
  console.log(req.originalUrl)
  console.log(req.path)
  console.log(req.hostname)
  res.send('We are in Admin Dashboard')
})

app.get('/user/:id', (req, res) => {
  console.log(req.baseUrl)
  console.log(req.originalUrl)
  console.log(req.path)
  console.log(req.hostname)
  console.log(req.ip)
  console.log(req.method)
  console.log(req.protocol)
  console.log(req.params)
  console.log(req.params.id)
  console.log(req.query)
  res.send('Hello World')
})

app.post('/user/', (req, res) => {
  console.log(req.body);
  res.send('Hello world post')
})
app.use('/admin', adminRoute)

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});