//dependencis
const express = require('express')
const cookieParser = require('cookie-parser')

//module scaffouling
const app = express()
const adminRouter = express.Router()

//middleware
app.use(cookieParser())
app.use(express.json())

const loggerWrapper = (options) => {
  return (req, res, next) => {
    if (options.log) {
      console.log(
        `${new Date(Date.now()).toLocaleString()} - ${req.method} - ${
          req.originalUrl
        } - ${req.protocol} - ${req.ip}`
      );
      next();
    } else {
      throw new Error('Failed to log')
    }
  }
}

adminRouter.use(loggerWrapper({log: true}));

adminRouter.get('/dashboard', (req, res) => {
  res.send('Dashboard' )
})
app.use('/admin', adminRouter)
app.get('/about', (req, res) => {
  res.send('Hello word')
})

const errorMiddleware = (err, req, res, next) => {
  console.log(err.message);
  res.status(500).send('There was a server side error!');
}
adminRouter.use(errorMiddleware)
app.listen(3000, () => {
  console.log('Server is runing http://localhost:3000')
})