import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import AppHome from '../views/home/AppHome';
import AplicationRouter from './AplicationRouter';
import AuthRouter from './AuthRouter';
import PrivateRoutes from './PrivateRoutes';
import PublicRoutes from './PublicRoutes';



const AppRoutes = () => {

  const {userAuth} = useContext(AuthContext);

  // Verifiacmos si existe en el SesionStore el Usuario (a través del contexto)
  const isLogged = userAuth;

  return (
    <BrowserRouter>
      <Routes>

        <Route path='/' element={<AppHome />} />

        <Route
          path='/auth/*'
          element={
            <PublicRoutes isLogged={isLogged} >
              <AuthRouter />
            </PublicRoutes>
          }
        />

        <Route
          path='/somm/*'
          element={
            <PrivateRoutes isLogged={isLogged} >
              <AplicationRouter />
            </PrivateRoutes>
          }
        />


      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes
