import { useContext } from 'react'
import { Button } from '@mui/material';
import AuthHelpers from '../../../helpers/AuthHelpers';
import AuthContext from '../../../context/AuthContext';
const userAuth = 'userAuth';

const Logout = () => {

  const {setUserAuth} = useContext(AuthContext);

  const handleSubmitLogout = async (event)  => {
    event.preventDefault();

      // Usamos el Helper para guardar en SesionStorage al Usuario
      AuthHelpers.UserAuthDelete(userAuth);
      setUserAuth(false);
  };

  return (
    <Button
        variant="contained"
        onClick={handleSubmitLogout}
    >
        Logout
    </Button>
  )
}

export default Logout
