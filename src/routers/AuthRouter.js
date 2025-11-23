import { Routes, Route } from 'react-router-dom';
import NavBar from '../components/home/NavBar';
import Login from '../views/home/login/Login';
import View404 from '../views/home/View404';

const AuthRouter = () => {
  return (
    <>
        <NavBar text='Inicio' path='/' />
        <Routes>
            <Route path='/login' element={<Login />} />
            <Route path='/404' element={<View404 />} />
        </Routes>
    </>
  )
}

export default AuthRouter
