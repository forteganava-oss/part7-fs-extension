const blogRouter = require('express').Router()
const jwt = require('jsonwebtoken')

const Blog = require('../models/blog')
const User = require('../models/user')

const { userExtractor } = require('../utils/middleware');


blogRouter.get('/', async (request, response) => {
  const blogs = await Blog.find({}).populate('user', { username: 1, name: 1 }
  )
  response.json(blogs)
})


blogRouter.post('/', userExtractor, async (request, response, next) => {
  const { title, author, url, likes } = request.body
  
  const user = request.user
  const blog = new Blog({
    title,
    author,
    url,
    likes,
    user: user._id
  })
  try {
    const result = await blog.save()
    user.blogs = user.blogs.concat(result._id)
    await user.save()
    response.status(201).json(result)
  } catch (error) {
    next(error)
  }
})

blogRouter.post('/:id/likes', userExtractor, async (request, response, next) => {
  try {
    const blog = await Blog.findById(request.params.id).orFail()
    blog.likes += 1
    const updatedBlog = await blog.save()
    response.status(200).json(updatedBlog)
  } catch (error) {
    next(error)
  }
})

blogRouter.delete('/:id', async (request, response, next) => {
  try {
    const decodedToken = jwt.verify(request.token, process.env.SECRET)
    if (!decodedToken.id) {
      return response.status(401).json({ error: 'token invalid' })
    }

    const blog = await Blog.findById(request.params.id).orFail()
    if (!blog.user || blog.user.toString() !== decodedToken.id.toString()) {
      return response.status(401).json({ error: 'only creator can delete a blog' })
    }

    await blog.deleteOne()
    await User.updateOne(
      { _id: blog.user },
      { $pull: { blogs: blog._id } }
    )
    response.status(204).end()
  } catch (error) {
    next(error)
  }
})

blogRouter.put('/:id', userExtractor, async (request, response, next) => {
  try {
    const { title, author, url, likes } = request.body
    const blogToUpdate = await Blog.findById(request.params.id).orFail()
    if (!blogToUpdate.user || blogToUpdate.user.toString() !== request.user._id.toString()) {
      return response.status(401).json({ error: 'only creator can update a blog' })
    }

    blogToUpdate.title = title ?? blogToUpdate.title
    blogToUpdate.author = author ?? blogToUpdate.author
    blogToUpdate.url = url ?? blogToUpdate.url
    blogToUpdate.likes = likes ?? blogToUpdate.likes
    const resp = await blogToUpdate.save()
    response.status(200).json(resp)
  } catch (error) {
    next(error)
  }
})


module.exports = blogRouter
