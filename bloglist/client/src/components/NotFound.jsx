import { Box, Button, Paper, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
const NotFound = () => (
  <Box sx={{ width: 'min(100% - 32px, 960px)', mx: 'auto', my: 4 }}>
    <Paper elevation={0} sx={{ p: 4, border: 1, borderColor: 'divider' }}>
      <Typography variant="h5" gutterBottom>
        404 - Page not found
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        The requested URL does not exist.
      </Typography>
      <Button component={Link} to="/" replace variant="contained">
        Back to Blog List
      </Button>
    </Paper>
  </Box>
)
export default NotFound