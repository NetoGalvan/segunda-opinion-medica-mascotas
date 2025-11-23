import { createContext, useState } from "react";

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    // Obtenemos el usuario y estado de la sesión
    const [userAuth, setUserAuth] = useState(
                                        () =>{
                                            return JSON.parse(window.sessionStorage.getItem('userAuth'))
                                        }
                                    );

    return (
        <AuthContext.Provider value={{userAuth, setUserAuth}} >
            {children}
        </AuthContext.Provider>
    )
}

export { AuthProvider };
export default AuthContext;