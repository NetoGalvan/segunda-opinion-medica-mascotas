import * as React from 'react';
import NavBar from '../../components/home/NavBar';
import CssBaseline from '@mui/material/CssBaseline';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Box from '@mui/material/Box';
import { Container, Grid, Paper, Typography } from '@mui/material';


function AppHome() {
  const mdTheme = createTheme();
  return (

    <ThemeProvider theme={mdTheme}>
      <Box sx={{ display: 'flex' }}>
        <CssBaseline />
        <NavBar text='Iniciar Sesión' path='/auth/login' />

          <Container maxWidth="xl" sx={{ mt: 8, mb: 4 }}>
                <Grid container mt={3}>
                    <Grid item xs={12} md={12} lg={12}>
                        <Paper
                            sx={{
                            p: 2,
                            display: 'flex',
                            flexDirection: 'column',
                            height: 'auto',
                            }}
                        >

                            <Typography variant="h1" color="initial" className='text-center' align='center' >
                            Inicio
                            </Typography>

                        </Paper>
                    </Grid>
                </Grid>
          </Container>

      </Box>
    </ThemeProvider>

  );
}

export default AppHome;
