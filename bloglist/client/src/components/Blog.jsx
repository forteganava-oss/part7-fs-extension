import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Box, Button, Card, CardContent, Collapse, Link as MuiLink, Stack, Typography } from '@mui/material'


const BlogItem = ({ blog, user, onLike, onDelete, canLike }) => {
  const [visible, setVisible] = useState(false)
  const blogOwnerId = typeof blog.user === 'string' ? blog.user : blog.user?.id
  const isCreator = blogOwnerId === user?.id
  const handleDeleteButton = async () => {
    if (!window.confirm(`Remove blog "${blog.title}" by ${blog.author}?`)) {
      return
    }
    await onDelete(blog)
  }

  return (
    <Card component="article" elevation={0} sx={{ border: 1, borderColor: 'divider', borderRadius: 3 }}>
      <CardContent sx={{ p: { xs: 2, sm: 2.5 }, '&:last-child': { pb: { xs: 2, sm: 2.5 } } }}>
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="h6" component="h2" fontWeight={700} sx={{ lineHeight: 1.3 }}>
              <Link to={`/blogs/${blog.id}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                {blog.title}
              </Link>
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              By {blog.author || 'Unknown author'}
            </Typography>
          </Box>
          <Button
            variant="text"
            onClick={() => setVisible(!visible)}
            aria-expanded={visible}
            sx={{ flexShrink: 0 }}
          >
            {visible ? 'hide' : 'view'}
          </Button>
        </Stack>
        <Collapse in={visible} unmountOnExit>
          <Box sx={{ pt: 2 }}>
            <MuiLink href={blog.url} target="_blank" rel="noreferrer" underline="hover">
              Visit blog
            </MuiLink>
            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', mt: 1.5 }}>
              <Typography variant="body2" color="text.secondary">{blog.likes} likes</Typography>
              {(canLike || isCreator) && onLike && (
                <Button size="small" variant="contained" onClick={() => onLike(blog)}>Like</Button>
              )}
              {isCreator && onDelete && (
                <Button size="small" color="error" variant="outlined" onClick={handleDeleteButton}>
                  Delete
                </Button>
              )}
            </Stack>
          </Box>
        </Collapse>
      </CardContent>
    </Card>
  )
}
const Blog = ({ blogs, user, onLike, onDelete, canLike }) => {
  const sortedBlogs = [...blogs].sort((a, b) => b.likes - a.likes)
  return (
    <Stack spacing={1.5}>
      {sortedBlogs.map(blog =>
        <BlogItem key={blog.id} blog={blog} user={user} onLike={onLike} onDelete={onDelete} canLike={canLike} />
      )}
    </Stack>
  )

}

export default Blog