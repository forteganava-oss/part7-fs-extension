import { Alert, Box } from '@mui/material'

const Notification = ({ message }) => {
  if (message === null) {
    return null
  }

  return (
    <Box sx={{ position: 'fixed', top: 16, left: '50%', zIndex: theme => theme.zIndex.snackbar, transform: 'translateX(-50%)', width: 'min(calc(100% - 32px), 520px)' }}>
      <Alert
        severity={message.type === 'success' ? 'success' : 'error'}
        role="status"
        variant="filled"
        sx={{
          alignItems: 'center',
          borderRadius: 2,
          boxShadow: '0 8px 24px rgba(27,45,75,0.2)',
          '& .MuiAlert-message': { fontWeight: 600 },
        }}
      >
        {message.text}
      </Alert>
    </Box>
  )
}

export default Notification