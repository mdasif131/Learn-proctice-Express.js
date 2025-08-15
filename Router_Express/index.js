const express = require('express');
const app = express();

const adminRouter = require('./adminRouter');
const router_Route = require('./router_RouterUse');
// const publicRouter = require('./publicRouter');



// app.use('/', publicRouter)
app.use('/admin', adminRouter)
app.use('/', router_Route)

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
