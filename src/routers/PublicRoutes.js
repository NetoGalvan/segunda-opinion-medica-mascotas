import React from 'react'
import { Navigate } from 'react-router-dom'

const PublicRoutes = ({children, isLogged}) => {
  return isLogged ? <Navigate to='/somm/welcome' /> : children;
}

export default PublicRoutes;