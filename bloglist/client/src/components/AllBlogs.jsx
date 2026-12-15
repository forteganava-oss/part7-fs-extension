import Blog from './Blog'
import { Box, Chip, Container, Stack, Typography } from '@mui/material'

const AllBlogs = ({ blogs, user, onLike, onDelete }) => (
  <Container component="section" maxWidth="md" sx={{ py: { xs: 4, sm: 7 } }}>
    <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
      <Box>
        <Typography variant="overline" color="primary.main" fontWeight={700}>BLOG LIST</Typography>
        <Typography variant="h4" component="h1" fontWeight={750} letterSpacing="-0.035em">
          Latest posts
        </Typography>
      </Box>
      <Chip label={blogs.length} color="primary" variant="outlined" aria-label={`${blogs.length} blogs`} />
    </Stack>
    {blogs.length > 0
      ? (
        <Blog
          blogs={blogs}
          user={user}
          canLike={Boolean(user)}
          onLike={onLike}
          onDelete={onDelete}
        />
      )
      : <Typography color="text.secondary">No blogs to display.</Typography>}
  </Container>
)

export default AllBlogs

