import {createContext, useState, useEffect} from 'react'
import blogService from '../services/blogService'
import { getUser, removeUser, saveUser } from '../services/persistentUser'

const UserContext = createContext()
export default UserContext

export const UserContextProvider = (props) => {
    const [user,setUser] = useState(() => getUser())
    useEffect(() => {
    if (user?.token && user.id) {
      blogService.setToken(user.token);
      saveUser(user)
    } else {
      blogService.setToken(null);
      removeUser()
    }
  }, [user]);

   

    
    return (
        <UserContext.Provider value={[user,setUser]}>
            {props.children}
        </UserContext.Provider>
    )

}