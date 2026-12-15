import { Box, Container, Stack, Typography } from '@mui/material'

const Footer = () => {
  return (
    <Box component="footer" sx={{ mt: 'auto', borderTop: 1, borderColor: 'divider', bgcolor: 'background.paper' }}>
      <Container maxWidth="md" sx={{ py: 2 }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={0.5} sx={{ justifyContent: 'space-between' }}>
          <Typography variant="caption" color="text.secondary">
            © {new Date().getFullYear()} Blog List
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Created by Fernando Ortega
          </Typography>
        </Stack>
      </Container>
    </Box>
  )
}

export default Footer