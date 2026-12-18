import { Link, useNavigate, useParams } from 'react-router-dom'
import { Button, Card, CardContent, Container, Link as MuiLink, Stack, Typography } from '@mui/material'
import {useBlogs} from '../hooks/useBlogs'
import useUserContext from '../hooks/useUserContext'


const BlogDetails = () => {
  const [user] = useUserContext()
  const {
    blogs = [],
    isPending,
    isDeleting,
    isUpdating,
    updateBlog: updateLikes,
    deleteBlog: deleteBlogFromServer,
  } = useBlogs()
  const { id } = useParams()
  const navigate = useNavigate()
  const blog = blogs.find(item => item.id === id)

  if (!blog) {
    return (
      <Container maxWidth="md" sx={{ py: 6 }}>
        <Typography color="text.secondary" sx={{ mb: 2 }}>
          {isPending ? 'Loading blog...' : 'Blog not found'}
        </Typography>
        <MuiLink component={Link} to="/">Back to blogs</MuiLink>
      </Container>
    )
  }

  const blogOwnerId = typeof blog.user === 'string' ? blog.user : blog.user?.id
  const isCreator = Boolean(user?.id && blogOwnerId && blogOwnerId === user.id)

  const handleDelete = async () => {
    if (!window.confirm(`Remove blog "${blog.title}" by ${blog.author}?`)) {
      return
    }
    deleteBlogFromServer(blog.id, {
      onSuccess: () => navigate('/')
    })
    
  }
  const handleLike = () => {
    updateLikes(blog.id)
  }

  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, sm: 6 } }}>
      <MuiLink component={Link} to="/" underline="hover">← Back to blogs</MuiLink>
      <Card component="article" elevation={0} sx={{ mt: 3, border: 1, borderColor: 'divider', borderRadius: 4 }}>
        <CardContent sx={{ p: { xs: 3, sm: 5 } }}>
          <Typography variant="overline" color="primary.main" fontWeight={700}>BLOG DETAILS</Typography>
          <Typography variant="h3" component="h1" fontWeight={750} letterSpacing="-0.04em" sx={{ mt: 0.5, mb: 1 }}>
            {blog.title}
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            By {blog.author || 'Unknown author'}
          </Typography>
          <MuiLink href={blog.url} target="_blank" rel="noreferrer" underline="hover">
            {blog.url}
          </MuiLink>
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            added by {blog.user?.name || 'unknown'}
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 2.5, mb: 2 }}>
            {blog.likes} likes {user && (
              <Button variant="contained" onClick={handleLike} disabled={isUpdating}>
                Like
              </Button>
            )}
          </Typography>
          <Typography sx={{ mt: 2.5, mb: 2, fontSize: '1.23rem', fontWeight: 600 }}>
            comments
          </Typography>
          {
            blog.comments.length > 0 && 
              blog.comments.map ( (comment,index) => 
                <Typography key={index} color="text.secondary" sx={{ mt: 2.5, mb: 2 }}>
                  {comment}
                </Typography>
              )
          }
          <Stack direction="row" spacing={1}>
            
            {isCreator && (
              <Button color="error" variant="outlined" onClick={handleDelete} disabled={isDeleting}>
                Delete
              </Button>
            )}
          </Stack>
        </CardContent>
      </Card>
    </Container>
  )
}

export default BlogDetails
