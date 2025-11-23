import { Routes, Route } from 'react-router-dom';
import Welcome from '../views/dashboard/home/content/Welcome';
import Pet from '../views/dashboard/home/content/Pet';
import Main from '../views/dashboard/home/Main';
import Footer from '../components/dashboard/home/Footer';
import Content from '../views/dashboard/home/Content';
import NavBar from '../components/dashboard/home/NavBar';

const AplicationRouter = () => {
  return (
    <>
        <Main>
            <NavBar />
                <Content>
                    <Routes>
                            <Route path='/welcome' element={<Welcome />} />
                            <Route path='/pet' element={<Pet />} />
                    </Routes>
                </Content>
            <Footer />
        </Main>

    </>
  )
}

export default AplicationRouter
