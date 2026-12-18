import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Box, Button, Paper, Stack, TextField, Typography } from '@mui/material'
import { notifyError } from '../utils/store'
import useUserContext from '../hooks/useUserContext'
import { useBlogs } from '../hooks/useBlogs'

const AddBlogForm = () => {
  const [user] = useUserContext()
  const navigate = useNavigate()
  const [newBlog, setNewBlog] = useState({ title: '', author: '', url: '' })
  const { addBlog: addBlogToServer, isAdding } = useBlogs()
  const handleAddBlog = async (event) => {
    event.preventDefault()
    if (!user?.token) {
      notifyError('You must be logged in to create a blog.')
      return false
    }
    addBlogToServer(newBlog, {
      onSuccess: () => navigate('/'),
    })
  }

  return (
    <Box sx={{ maxWidth: 720, mx: 'auto', px: 2, py: { xs: 4, sm: 7 } }}>
      <Paper
        component="form"
        onSubmit={handleAddBlog}
        elevation={0}
        sx={{
          p: { xs: 3, sm: 4 },
          border: 1,
          borderColor: 'divider',
          borderRadius: 4,
        }}
      >
        <Stack spacing={2.5}>
          <Box>
            <Typography
              variant="overline"
              color="primary.main"
              fontWeight={700}
            >
              NEW POST
            </Typography>
            <Typography variant="h4" component="h1" fontWeight={700}>
              Create a blog
            </Typography>
          </Box>
          <TextField
            id="blog-title"
            label="Title"
            value={newBlog.title}
            onChange={({ target }) =>
              setNewBlog({ ...newBlog, title: target.value })
            }
            fullWidth
          />
          <TextField
            id="blog-author"
            label="Author"
            value={newBlog.author}
            onChange={({ target }) =>
              setNewBlog({ ...newBlog, author: target.value })
            }
            fullWidth
          />
          <TextField
            id="blog-url"
            label="URL"
            value={newBlog.url}
            onChange={({ target }) =>
              setNewBlog({ ...newBlog, url: target.value })
            }
            fullWidth
          />
          <Button
            type="submit"
            variant="contained"
            size="large"
            sx={{ alignSelf: 'flex-start' }}
            disabled={isAdding}
          >
            Create blog
          </Button>
        </Stack>
      </Paper>
    </Box>
  )
}

export default AddBlogForm
