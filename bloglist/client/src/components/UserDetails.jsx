import { useUsers } from '../hooks/useUsers'
import { Link, useParams } from 'react-router-dom'
import {
  Card,
  CardContent,
  Container,
  Link as MuiLink,
  Stack,
  Typography,
} from '@mui/material'

const UserDetails = () => {
  const { users, isPending } = useUsers()
  const { id } = useParams()
  const user = users.find((item) => item.id === id)

  if (!user) {
    return (
      <Container maxWidth="md" sx={{ py: 6 }}>
        <Typography color="text.secondary" sx={{ mb: 2 }}>
          {isPending ? 'Loading user...' : 'User not found'}
        </Typography>
        <MuiLink component={Link} to="/">
          Back to blogs
        </MuiLink>
      </Container>
    )
  }

  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, sm: 6 } }}>
      <MuiLink component={Link} to="/users" underline="hover">
        ← Back to users
      </MuiLink>
      <Card
        component="article"
        elevation={0}
        sx={{ mt: 3, border: 1, borderColor: 'divider', borderRadius: 4 }}
      >
        <CardContent sx={{ p: { xs: 3, sm: 5 } }}>
          <Typography
            variant="h3"
            component="h1"
            fontWeight={750}
            letterSpacing="-0.04em"
            sx={{ mt: 0.5, mb: 3 }}
          >
            {user.name}
          </Typography>
          <Typography
            variant="h5"
            component="h1"
           
          >
            added blogs
          </Typography>
          <Stack spacing={1.2} sx= {{mt: 4}}>
            {user.blogs.map((blog) => (
              <Typography
                key={blog.id}
                color="text.secondary"
                sx={{ mt: 2.5, mb: 2 }}
              >
                {blog.title}
              </Typography>
            ))}
          </Stack>
        </CardContent>
      </Card>
    </Container>
  )
}

export default UserDetails
