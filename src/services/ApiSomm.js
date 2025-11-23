import axios from 'axios';
const LOGIN_URL = '/somm/som_login';
const ValueAuth = '123';

const  ApiLogin = async (params) => {
  const { data } =  await axios.post(LOGIN_URL, params,{
    headers: {
      'PHP-AUTH-USER' : ValueAuth
    }
  })

  return data;
}

const ApiSomm = {
  ApiLogin
}

export default ApiSomm
