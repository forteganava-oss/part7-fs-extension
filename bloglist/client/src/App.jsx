import { useEffect, useState } from 'react'
import loginService from './services/loginService'
import blogService from './services/blogService'
import Notification from './components/Notification'
import LoginForm from './components/LoginForm'
import Footer from './components/Footer'
import AllBlogs from './components/AllBlogs'
import BlogDetails from './components/BlogDetails'
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom'
import AddBlogForm from './components/AddBlogForm'
import {
  AppBar,
  Box,
  Button,
  CssBaseline,
  ThemeProvider,
  Toolbar,
  createTheme,
} from '@mui/material'
import ErrorBoundary from './components/ErrorBoundary'
import NotFound from './components/NotFound'

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#315eea' },
    background: { default: '#f4f7fb', paper: '#ffffff' },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    button: { fontWeight: 600, textTransform: 'none' },
  },
})


const App = () => {
  const [userName, setUserName] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [notificationMessage, setNotificationMessage] = useState(null)
  const [blogs, setBlogs] = useState([])
  const [blogsLoaded, setBlogsLoaded] = useState(false)

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogappUser')
    if (loggedUserJSON) {
      const storedUser = JSON.parse(loggedUserJSON)
      if (storedUser?.token && storedUser.id) {
        setUser(storedUser)
        blogService.setToken(storedUser.token)
      } else {
        window.localStorage.removeItem('loggedBlogappUser')
      }

    }
  }, [])
  useEffect(() => {
    let cancelled = false
    const fetchBlogs = async () => {
      try {
        const initialBlogs = await blogService.getAll()
        if (!cancelled) {
          setBlogs(initialBlogs)
          setBlogsLoaded(true)
        }
      } catch (error) {
        if (!cancelled) {
          setBlogsLoaded(true)
          setNotificationMessage({
            text: error.response?.data?.error || 'Could not load blogs',
            type: 'error',
          })
        }
      }
    }
    fetchBlogs()
    return () => {
      cancelled = true
    }

  }, [])

  const handleLogin = async (event) => {
    event.preventDefault()
    try {
      const newUser = await loginService.login({ username: userName, password })
      window.localStorage.setItem(
        'loggedBlogappUser', JSON.stringify(newUser)
      )
      blogService.setToken(newUser.token)
      setUser(newUser)
      setUserName('')
      setPassword('')
    } catch {
      setNotificationMessage({ text: 'Wrong credentials', type: 'error' })
      setTimeout(() => {
        setNotificationMessage(null)
      }, 5000)
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogappUser')
    blogService.setToken(null)
    setUser(null)
  }

  const createBlog = async (newBlog) => {
    if (!user?.token) {
      setNotificationMessage({
        text: 'You must be logged in to create a blog.',
        type: 'error',
      })
      return false
    }

    try {
      const result = await blogService.create(newBlog)
      const createdBlog = { ...result, user: user.id }
      const updatedUser = {
        ...user,
        blogs: [...(user.blogs || []), createdBlog],
      }

      setBlogs(currentBlogs => [...currentBlogs, createdBlog])
      setUser(updatedUser)
      window.localStorage.setItem('loggedBlogappUser', JSON.stringify(updatedUser))
      setNotificationMessage({
        text: `Blog "${createdBlog.title}" created successfully.`,
        type: 'success',
      })
      return true
    } catch (error) {
      setNotificationMessage({
        text: error.response?.data?.error || 'Could not create blog',
        type: 'error',
      })
      return false
    }
  }

  const handleLike = async (blog) => {
    try {
      const updatedBlog = await blogService.like(blog.id)
      setBlogs(currentBlogs =>
        currentBlogs.map(currentBlog =>
          currentBlog.id === updatedBlog.id ? updatedBlog : currentBlog
        )
      )
      if (user) {
        const updatedUser = {
          ...user,
          blogs: user.blogs.map(currentBlog =>
            currentBlog.id === updatedBlog.id ? updatedBlog : currentBlog
          ),
        }
        setUser(updatedUser)
        window.localStorage.setItem('loggedBlogappUser', JSON.stringify(updatedUser))
      }
    } catch (error) {
      setNotificationMessage({
        text: error.response?.data?.error || 'Could not like blog',
        type: 'error',
      })
    }
  }

  const handleDelete = async (blog) => {
    if (!user) {
      setNotificationMessage({
        text: 'You must be logged in to delete a blog.',
        type: 'error',
      })
      return false
    }

    try {
      await blogService.remove(blog.id)
      setBlogs(currentBlogs =>
        currentBlogs.filter(currentBlog => currentBlog.id !== blog.id)
      )
      const updatedUser = {
        ...user,
        blogs: (user.blogs || []).filter(userBlog => userBlog.id !== blog.id),
      }
      setUser(updatedUser)
      window.localStorage.setItem('loggedBlogappUser', JSON.stringify(updatedUser))
      setNotificationMessage({
        text: `Blog "${blog.title}" deleted successfully.`,
        type: 'success',
      })
      return true
    } catch (error) {
      setNotificationMessage({
        text: error.response?.data?.error || `Could not delete "${blog.title}"`,
        type: 'error',
      })
      return false
    }
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Notification message={notificationMessage} />
          <AppBar
            component="nav"
            position="static"
            color="inherit"
            elevation={0}
            sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: 'rgba(255,255,255,0.9)' }}
          >
            <Toolbar disableGutters sx={{ width: 'min(100% - 32px, 960px)', mx: 'auto', gap: 1 }}>
              <Button component={Link} to="/" color="primary" sx={{ mr: 'auto', fontSize: 18, fontWeight: 750 }}>
                Blog List
              </Button>
              {user
                ? <Button variant="outlined" onClick={handleLogout}>Log out</Button>
                : <Button component={Link} to="/login">Login</Button>}
              <Button component={Link} to="/create" variant={user ? 'contained' : 'text'}>
                Create Blog
              </Button>
            </Toolbar>
          </AppBar>
          <Box component="main" sx={{ flex: 1 }}>
            <ErrorBoundary>
              <Routes>

                <Route
                  path="/"
                  element={
                    <AllBlogs
                      blogs={blogs}
                      user={user}
                      onLike={handleLike}
                      onDelete={handleDelete}
                    />
                  }
                />
                <Route
                  path="/blogs/:id"
                  element={
                    <BlogDetails
                      blogs={blogs}
                      blogsLoaded={blogsLoaded}
                      user={user}
                      onLike={handleLike}
                      onDelete={handleDelete}
                    />
                  }
                />
                <Route path="/login" element={
                  user
                    ? <Navigate to="/" replace />
                    : <LoginForm
                      userName={userName}
                      password={password}
                      setUserName={setUserName}
                      setPassword={setPassword}
                      handleLogin={handleLogin}
                    />
                } />
                <Route path="/create" element={
                  <AddBlogForm createBlog={createBlog} user={user} />
                } />
                <Route path="*" element={<NotFound />} />

              </Routes>
            </ErrorBoundary>
          </Box>
          <Footer />
        </Box>   
      </Router>
    </ThemeProvider>
  )
}

export default App