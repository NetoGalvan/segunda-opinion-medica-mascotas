import React from 'react'
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Link from '@mui/material/Link';

function Copyright() {
    return (
      <Typography variant="body2" color="text.secondary">
        {'Copyright © '}
        <Link color="inherit" href="https://continentalassist.com/">
          Continental Assist
        </Link>{' '}
        {new Date().getFullYear()}
        {'.'}
      </Typography>
    );
}

const Footer = () => {
  return (
    <Box
        component="footer"
        sx={{
            position: "absolute",
            bottom: 0,
            width: 1,
        py: 2,
        px: 2,
        mt: 'auto',
        display: 'flex',
        backgroundColor: (theme) =>
            theme.palette.mode === 'light'
            ? theme.palette.grey[200]
            : theme.palette.grey[800],
        }}
    >
        <Container maxWidth='sm'>
            <Typography variant="body1" >
                Segunda Opinion Medica para Mascotas
            </Typography>
            <Copyright />
        </Container>
    </Box>
  )
}

export default Footer
