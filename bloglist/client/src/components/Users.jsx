import { Link } from 'react-router-dom'
import { useUsers } from '../hooks/useUsers'
import {
  Box,
  Link as MuiLink,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'

const Users = () => {
  const { users, isPending } = useUsers()
  if (isPending) {
    return <div>... loading data</div>
  }
  return (
    <Stack spacing={1.5} sx={{ mt: 4, px: 2 }}>
      <Box>
        <Typography color="primary.main" fontWeight={700}>
          USERS LIST
        </Typography>
        <Typography fontWeight={750} letterSpacing="-0.035em">
          List of registered Users:
        </Typography>
      </Box>
      <TableContainer component={Paper} elevation={1} sx={{ border: 1, borderColor: 'divider', backgroundColor: 'rgba(156, 191, 225, 0.26)' }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>User</TableCell>
              <TableCell>Username</TableCell>
              <TableCell align="right">Blogs</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map(user => (
              <TableRow key={user.id}>
                <TableCell>
                  <MuiLink component={Link} to={`/users/${user.id}`} underline="hover">
                    {user.name}
                  </MuiLink>
                </TableCell>
                <TableCell>
                  {user.username}
                </TableCell>
                <TableCell align="right">{user.blogs.length}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Stack>
  )
}

export default Users
