import { Link } from 'react-router-dom'
import { useUsers } from '../hooks/useUsers'
import { Box, Card, CardContent, Stack, Typography, Link as MuiLink } from '@mui/material'

const UserItem = ({ user }) => {
  return (
    <Card
      component="article"
      elevation={1}
      sx={{
        border: 1,
        borderColor: 'divider',
        borderRadius: 2,
        backgroundColor: 'rgba(231, 234, 195, 0.7)',
      }}
    >
      <CardContent
        sx={{
          p: { xs: 2, sm: 2.5 },
          '&:last-child': { pb: { xs: 2, sm: 2.5 } },
        }}
      >
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: 'center', justifyContent: 'space-between' }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Typography
              variant="h6"
              component="h4"
              fontWeight={500}
              sx={{ lineHeight: 1.3, ml: 20 }}
            >
              <MuiLink
                component={Link}
                to={`/users/${user.id}`}
                underline="hover"
                sx={{
                  color: 'rgba(20, 63, 236, 0.88)',
                  '&:hover': {
                    color: 'rgba(12, 42, 170, 1)',
                  },
                }}
              >
                Username: {user.username}
              </MuiLink>
            </Typography>
            <Typography
              variant="h6"
              component="h6"
              fontWeight={500}
              sx={{ lineHeight: 1.3, ml: 20 }}
            >
              Name: {user.name}
            </Typography>
          </Box>
          <Typography
            variant="h6"
            component="h6"
            fontWeight={500}
            sx={{ lineHeight: 1.3, pr: 15 }}
          >
            Blogs created: {user.blogs.length}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  )
}

const Users = () => {
  const { users, isPending } = useUsers()
  if (isPending) {
    return <div>... loading data</div>
  }
  return (
    <Stack spacing={1.5} sx={{ mt: 4, fontSize: '0.75 rem' }}>
      <Box sx={{ pl: 6 }}>
        <Typography color="primary.main" fontWeight={700}>
          USERS LIST
        </Typography>
        <Typography fontWeight={750} letterSpacing="-0.035em">
          List of registered Users:
        </Typography>
      </Box>

      {users.map((user) => (
        <UserItem key={user.id} user={user} />
      ))}
    </Stack>
  )
}

export default Users
