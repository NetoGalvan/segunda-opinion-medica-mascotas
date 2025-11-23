import React, { useContext } from 'react';
import ApiSomm from '../../../services/ApiSomm';
import AuthHelpers from '../../../helpers/AuthHelpers';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import TextField from '@mui/material/TextField';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Link from '@mui/material/Link';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import AuthContext from '../../../context/AuthContext';
import SweetAlertBasic from '../../../components/dashboard/sweetAlert/SweetAlertBasic';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import LoginValidate from './LoginValidate';



const Login = () => {

  const theme = createTheme();

  const {setUserAuth} = useContext(AuthContext);

  const schema = LoginValidate();

  const { register, handleSubmit, formState: {errors}  } = useForm({
    resolver: yupResolver(schema),
  });

  const handleSubmitLogin = async ( data, event ) => {
    event.preventDefault();
    try {

      const response = await ApiSomm.ApiLogin(data);

      if ( Array.isArray(response.resultado) ) {
        // Usamos el Helper para guardar en SesionStorage al Usuario
        AuthHelpers.UserAuthSave(response.resultado);
        // Si el login es correcto de da acceso al Dashboard y Asignamos la Autenticación
        setUserAuth(true);

        const dataAlert = {
          'titulo' : 'SOMM',
          'icon' : 'success',
          'text' : 'Bienvenido a Segunda Opinión Médica de tu Mascota',
        }
        SweetAlertBasic(dataAlert);

      } else {

        setUserAuth(false);
        const dataAlert = {
          'titulo' : 'SOMM',
          'icon' : 'error',
          'text' : 'Correo o Contraseña incorrecto',
        }
        SweetAlertBasic(dataAlert);

      }

    } catch (error) {

      console.log(error);

    }
  }

  return (
    <ThemeProvider theme={theme}>
      <Container component="main" maxWidth="xs">
        <CssBaseline />
        <Box
          sx={{
            marginTop: 8,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
            <LockOutlinedIcon />
          </Avatar>
          <Typography component="h1" variant="h5">
            Iniciar Sesión
          </Typography>
          <form onSubmit={handleSubmit(handleSubmitLogin)} noValidate sx={{ mt: 1 }}>
            <TextField
              margin="normal"
              required
              fullWidth
              id="correo"
              label="Ingresa tu correo"
              name="correo"
              autoComplete="correo"
              autoFocus
              {...register("correo")}
              error={!!errors?.correo}
              helperText={errors?.correo ? errors.correo.message : ''}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="ps"
              label="Ingresa tu contraseña"
              type="password"
              id="ps"
              autoComplete="ps"
              {...register("ps")}
              error={!!errors?.ps}
              helperText={errors?.ps ? errors.ps.message : ''}
            />
            <FormControlLabel
              control={<Checkbox value="remember" color="primary" />}
              label="Remember me"
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
            >
              Sign In
            </Button>
            <Grid container>
              <Grid item xs>
                <Link href="#" variant="body2">
                  Forgot password?
                </Link>
              </Grid>
              <Grid item>
                <Link href="#" variant="body2">
                  {"Don't have an account? Sign Up"}
                </Link>
              </Grid>
            </Grid>
          </form>
        </Box>

      </Container>
    </ThemeProvider>
  );
}

export default Login
