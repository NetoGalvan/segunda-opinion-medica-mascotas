
const UserAuthSave = (user) => {
    // Guardamos el usuario en la Sesión
    const saveUser = JSON.stringify(user[0]);
    // Esta función no devuelve respuesta
    window.sessionStorage.setItem('userAuth', saveUser);

    return true;
}

const UserAuthDelete = (user) => {

    // Eliminamos al usuario de la Sesión
    window.sessionStorage.removeItem(user);

    return false;
}

const AuthHelper = {
    UserAuthSave,
    UserAuthDelete
}
export default AuthHelper

