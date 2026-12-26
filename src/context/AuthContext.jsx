/* eslint-disable react-refresh/only-export-components */
import { createContext,useContext,useState } from "react"

  const AuthContext = createContext();

  export function AuthProvider({children}){

    const [loggedInUser, setLoggedInUser] = useState(()=>{
      const savedUser = localStorage.getItem("loggedInUser");

      return savedUser? JSON.parse(savedUser): null
    });

    const login =(user)=>{
      const userData = {
        name: user.name,
        email: user.email
      };

      localStorage.setItem("loggedInUser",JSON.stringify(userData));

      setLoggedInUser(userData);

    }

    const logout =()=>{
      localStorage.removeItem("loggedInUser");

      setLoggedInUser(null);
    }

    return(
      <AuthContext.Provider value={{loggedInUser,login,logout}}>

        {children}
      </AuthContext.Provider>
    )


  }

  export function useAuth(){
    return useContext(AuthContext)
  }

