import { useState,useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Notification from './Notification'
import { Box, Button, Paper, Stack, TextField, Typography } from '@mui/material'
import { useNotificationStore } from '../utils/store';

const AddBlogForm = ({ createBlog,user }) => {
  const navigate = useNavigate()
  const [newBlog, setNewBlog] = useState({ title:'',author:'',url:'' })
  const errorMessage = useNotificationStore()
  useEffect(() => {
    if (!user) {
      errorMessage('Not a user logged in')
      const timer = setTimeout(() => {
        navigate('/')
      }, 3000)

      return () => clearTimeout(timer)
    }
  }, [user, navigate])

  if (!user) {
    return (
      <Box sx={{ maxWidth: 720, mx: 'auto', p: 3 }}>
        <Notification />
      </Box>
    )
  }
  const handleAddBlog = async (event) => {
    event.preventDefault()
    const created = await createBlog(newBlog)
    if (created) {
      navigate('/')
    }
  }

  return (
    <Box sx={{ maxWidth: 720, mx: 'auto', px: 2, py: { xs: 4, sm: 7 } }}>
      <Paper component="form" onSubmit={handleAddBlog} elevation={0} sx={{ p: { xs: 3, sm: 4 }, border: 1, borderColor: 'divider', borderRadius: 4 }}>
        <Stack spacing={2.5}>
          <Box>
            <Typography variant="overline" color="primary.main" fontWeight={700}>NEW POST</Typography>
            <Typography variant="h4" component="h1" fontWeight={700}>Create a blog</Typography>
          </Box>
          <TextField
            id="blog-title"
            label="Title"
            value={newBlog.title}
            onChange={({ target }) => setNewBlog({ ...newBlog, title: target.value })}
            fullWidth
          />
          <TextField
            id="blog-author"
            label="Author"
            value={newBlog.author}
            onChange={({ target }) => setNewBlog({ ...newBlog, author: target.value })}
            fullWidth
          />
          <TextField
            id="blog-url"
            label="URL"
            value={newBlog.url}
            onChange={({ target }) => setNewBlog({ ...newBlog, url: target.value })}
            fullWidth
          />
          <Button type="submit" variant="contained" size="large" sx={{ alignSelf: 'flex-start' }}>
            Create blog
          </Button>
        </Stack>
      </Paper>
    </Box>
  )
}

export default AddBlogForm