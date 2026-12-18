const express = require('express')
const mongoose = require('mongoose')
const config = require('./utils/config')
const logger = require('./utils/logger')
const app = express()
const blogsRouter = require('./controllers/blogs')
const usersRouter = require('./controllers/users')
const loginRouter = require('./controllers/login')
const Blog = require('./models/blog')
const User = require('./models/user')

const middleware = require('./utils/middleware')
const path = require('path')



logger.info('connecting to',config.mongoUrl)

mongoose
  .connect(config.mongoUrl,{ family:4 })
  .then(()=>{
    logger.info('connected to MongoDB')
  })
  .catch((error)=>{
    logger.error('error connection to MongoDB:', error.message)
  })

app.use(express.json())
app.use(middleware.tokenExtractor)
app.use('/api/blogs',blogsRouter)
app.use('/api/users',usersRouter)
app.use('/api/login',loginRouter)
if (
  process.env.NODE_ENV === 'test' &&
  process.env.TEST_MONGODB_URI &&
  process.env.TEST_MONGODB_URI !== process.env.MONGODB_URI
) {
  app.post('/api/testing/reset', async (request, response, next) => {
    try {
      await Promise.all([Blog.deleteMany({}), User.deleteMany({})])
      response.status(204).end()
    } catch (error) {
      next(error)
    }
  })
}
app.get('/api/ping', (req,res) => {
  res.json({message: 'pong', time: new Date().toISOString()})
})
const distPath = path.join(__dirname, '../client/dist')
app.use(express.static(distPath))
app.get('/{*splat}', (req, res, next) => {
    if (req.path.startsWith('/api')) {
      return next()
    }
    res.sendFile(path.join(distPath, 'index.html'))
  })


app.use(middleware.errorHandler)

module.exports = app