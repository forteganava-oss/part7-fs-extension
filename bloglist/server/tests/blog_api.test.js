
const { test, after, describe, beforeEach } = require('node:test')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const Blog = require('../models/blog')
const assert = require('node:assert')
const User = require('../models/user')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const test_helper = require('../utils/test_helper')

const api = supertest(app)

describe('when there is initially one user in db', () => {
  beforeEach(async () => {
    await User.deleteMany({})

    const passwordHash = await bcrypt.hash('sekret', 10)
    const user = new User({
      username: 'root',
      passwordHash,
    })

    await user.save()
  })

  test('creation succeeds with a fresh username', async () => {
    const usersAtStart = await test_helper.usersInDb()

    const newUser = {
      username: 'mluukkai',
      name: 'Matti Luukkainen',
      password: 'salainen',
    }

    await api
      .post('/api/users')
      .send(newUser)
      .expect(201)
      .expect('Content-Type', /application\/json/)

    const usersAtEnd = await test_helper.usersInDb()
    assert.strictEqual(usersAtEnd.length, usersAtStart.length + 1)

    const usernames = usersAtEnd.map(u => u.username)
    assert(usernames.includes(newUser.username))
  })

  test('creation fails with proper statuscode and message if username already taken', async () => {
    const usersAtStart = await test_helper.usersInDb()

    const newUser = {
      username: 'root',
      name: 'Superuser',
      password: 'salainen',
    }

    const result = await api
      .post('/api/users')
      .send(newUser)
      .expect(400)
      .expect('Content-Type', /application\/json/)

    const usersAtEnd = await test_helper.usersInDb()
    assert(result.body.error.includes('expected `username` to be unique'))
    assert.strictEqual(usersAtEnd.length, usersAtStart.length)
  })

  test('login returns the user blogs', async () => {
    const user = await User.findOne({ username: 'root' })
    const blog = await new Blog({
      title: 'A test blog',
      author: 'Test author',
      url: 'https://example.com',
      user: user._id,
    }).save()
    user.blogs = user.blogs.concat(blog._id)
    await user.save()

    const response = await api
      .post('/api/login')
      .send({ username: 'root', password: 'sekret' })
      .expect(200)

    assert.strictEqual(response.body.id, user._id.toString())
    assert.strictEqual(response.body.blogs.length, 1)
    assert.strictEqual(response.body.blogs[0].title, blog.title)
  })
})

describe('when there are initially some blogs saved', () => {
  let token = null
  let otherUserToken = null

  const initialBlogs = [
    {
      title: 'Importance of HTML',
      author: 'Michael Caine',
      url: 'not defined',
      likes: 4,
    },
    {
      title: 'Making javascript easy',
      author: 'Stephanos Urieller',
      url: 'unknown',
      likes: 23,
    },
    {
      title: 'Express is fun',
      author: 'Luca Cadalora',
      url: 'who knows',
      likes: 12,
    },
  ]

  beforeEach(async () => {
    await Blog.deleteMany({})
    await User.deleteMany({})

    const passwordHash1 = await bcrypt.hash('akinakne', 10)
    const passwordHash2 = await bcrypt.hash('giligili', 10)

    const initialUsers = [
      new User({
        username: 'root',
        name: 'Supername',
        passwordHash: passwordHash1,
      }),
      new User({
        username: 'milukai',
        name: 'Miluka',
        passwordHash: passwordHash2,
      }),
    ]

    const savedUsers = await Promise.all(initialUsers.map(u => u.save()))

    const blogObjects = initialBlogs.map(blog => new Blog({
      ...blog,
      user: savedUsers[0]._id,
    }))
    await Promise.all(blogObjects.map(blog => blog.save()))

    const userForToken = {
      username: savedUsers[0].username,
      id: savedUsers[0]._id,
    }

    token = jwt.sign(userForToken, process.env.SECRET)
    otherUserToken = jwt.sign({
      username: savedUsers[1].username,
      id: savedUsers[1]._id,
    }, process.env.SECRET)
  })

  test('blogs are returned as json', async () => {
    await api
      .get('/api/blogs')
      .expect(200)
      .expect('Content-Type', /application\/json/)
  })

  test('all blogs saved are returned', async () => {
    const resp = await api.get('/api/blogs')
    assert.strictEqual(resp.body.length, initialBlogs.length)
  })

  test('id is returned as id not _id', async () => {
    const resp = await api.get('/api/blogs')
    const blogChecked = resp.body[0]
    assert.strictEqual(Object.hasOwn(blogChecked, 'id'), true)
  })

  test('a blog can be added with a valid token', async () => {
    const newBlog = {
      title: 'Michael Owen',
      author: 'Ben Stiller',
      url: 'not known',
      likes: 23,
    }

    await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send(newBlog)
      .expect(201)
      .expect('Content-Type', /application\/json/)

    const resp = await api.get('/api/blogs')
    const authors = resp.body.map(blog => blog.author)
    assert.strictEqual(resp.body.length, initialBlogs.length + 1)
    assert(authors.includes('Ben Stiller'))
  })

  test('adding a blog fails with 401 if token is not provided', async () => {
    const newBlog = {
      title: 'Unauthorized Blog',
      author: 'Anonymous',
      url: 'http://example.com',
      likes: 5,
    }

    await api
      .post('/api/blogs')
      .send(newBlog)
      .expect(401)

    const resp = await api.get('/api/blogs')
    assert.strictEqual(resp.body.length, initialBlogs.length)
  })

  test('likes to 0 if missing', async () => {
    const newBlog = {
      title: 'Likes proof',
      author: 'Me',
      url: 'I dont know',
    }

    await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send(newBlog)
      .expect(201)
      .expect('Content-Type', /application\/json/)

    const resp = await api.get('/api/blogs')
    const respObject = resp.body.find(blog => blog.author === 'Me')
    assert.strictEqual(respObject.likes, 0)
  })

  test('title or url missing error 400', async () => {
    const newBlog = {
      author: 'Pepe',
      url: 'any',
      likes: 2,
    }

    await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send(newBlog)
      .expect(400)

    const resp = await api.get('/api/blogs')
    assert.strictEqual(resp.body.length, initialBlogs.length)
  })

  test('a blog can be deleted', async () => {
    const blogs = await api.get('/api/blogs')
    const blogToDelete = blogs.body[1]
    const owner = await User.findOne({ username: 'root' })
    owner.blogs = owner.blogs.concat(blogToDelete.id)
    await owner.save()

    await api
      .delete(`/api/blogs/${blogToDelete.id}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(204)

    const resp = await api.get('/api/blogs')
    assert.strictEqual(resp.body.length, initialBlogs.length - 1)
    const updatedOwner = await User.findById(owner._id)
    assert(!updatedOwner.blogs.some(blogId => blogId.toString() === blogToDelete.id))
  })

  test('a blog cannot be deleted by a different user', async () => {
    const blogs = await api.get('/api/blogs')
    const blogToKeep = blogs.body[0]

    await api
      .delete(`/api/blogs/${blogToKeep.id}`)
      .set('Authorization', `Bearer ${otherUserToken}`)
      .expect(401)

    const resp = await api.get('/api/blogs')
    assert.strictEqual(resp.body.length, initialBlogs.length)
  })

  test('a blog has been updated', async () => {
    const blogs = await api.get('/api/blogs')
    const blogToUpdate = blogs.body[1]
    const updatedBlog = {
      ...blogToUpdate,
      likes: 123,
    }

    const response = await api
      .put(`/api/blogs/${blogToUpdate.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send(updatedBlog)
      .expect(200)
      .expect('Content-Type', /application\/json/)

    assert.strictEqual(response.body.likes, 123)

    const results = await api.get('/api/blogs')
    const updated = results.body.find(item => item.id === updatedBlog.id)
    assert.strictEqual(updated.likes, 123)
  })

  test('an authenticated user can like a blog', async () => {
    const blogs = await api.get('/api/blogs')
    const blogToLike = blogs.body[0]

    const response = await api
      .post(`/api/blogs/${blogToLike.id}/likes`)
      .set('Authorization', `Bearer ${otherUserToken}`)
      .expect(200)

    assert.strictEqual(response.body.likes, blogToLike.likes + 1)
  })

  test('liking a blog requires authentication', async () => {
    const blogs = await api.get('/api/blogs')

    await api
      .post(`/api/blogs/${blogs.body[0].id}/likes`)
      .expect(401)
  })

  test('a blog cannot be updated without a token', async () => {
    const blogs = await api.get('/api/blogs')
    const blogToUpdate = blogs.body[0]

    await api
      .put(`/api/blogs/${blogToUpdate.id}`)
      .send({ likes: 123 })
      .expect(401)
  })

  test('a blog cannot be updated by a different user', async () => {
    const blogs = await api.get('/api/blogs')
    const blogToUpdate = blogs.body[0]

    await api
      .put(`/api/blogs/${blogToUpdate.id}`)
      .set('Authorization', `Bearer ${otherUserToken}`)
      .send({ likes: 123 })
      .expect(401)

    const response = await api.get('/api/blogs')
    const unchangedBlog = response.body.find(blog => blog.id === blogToUpdate.id)
    assert.strictEqual(unchangedBlog.likes, blogToUpdate.likes)
  })
})

after(async () => {
  await mongoose.connection.close()
})
