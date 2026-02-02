const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()

const subjectRoutes = require('./routes/subject')
const userRoutes = require('./routes/user')

const app = express()

// middleware
app.use(cors({ origin: 'https://ipd-1-ogw5.onrender.com', credentials: true}))
app.use(express.json())

app.use((req, res, next) => {
  console.log(req.method, req.path)
  next()
})

// routes
app.use('/api/subject', subjectRoutes)
app.use('/api/user', userRoutes)

// connect to DB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log('Connected to DB & listening on port', process.env.PORT)
    })
  })
  .catch(err => console.log(err))
