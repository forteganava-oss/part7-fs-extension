import Blog from './Blog'
import { Box, Chip, Container, Stack, Typography } from '@mui/material'

import { useBlogs } from '../hooks/useBlogs'

const AllBlogs = () => {
  
  const { blogs, isPending} = useBlogs()
   
   if (isPending) {return  <div>...loading data</div>}
  return (
  <Container component="section" maxWidth="md" sx={{ py: { xs: 4, sm: 7 } }}>
    <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
      <Box>
        <Typography variant="overline" color="primary.main" fontWeight={700}>BLOG LIST</Typography>
        <Typography variant="h4" component="h1" aria-label="blogs" fontWeight={750} letterSpacing="-0.035em">
          Latest posts
        </Typography>
      </Box>
      <Chip label={blogs.length} color="primary" variant="outlined" aria-label={`${blogs.length} blogs`} />
    </Stack>
    {blogs.length > 0
      ? (
        <Blog />
      )
      : <Typography color="text.secondary">No blogs to display.</Typography>}
  </Container>
)}

export default AllBlogs

