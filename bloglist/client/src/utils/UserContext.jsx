import {createContext, useState, useEffect} from 'react'
import blogService from '../services/blogService'

const readStoredUser = () => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogappUser')
    if (!loggedUserJSON) return null
    try {
        const storedUser = JSON.parse(loggedUserJSON)
        if (storedUser?.token && storedUser.id){
            return storedUser
        }
        } catch {
            window.localStorage.removeItem('loggedBlogappUser')
            return null
        }
        window.localStorage.removeItem('loggedBlogappUser')
        return null
}

const UserContext = createContext()
export default UserContext

export const UserContextProvider = (props) => {
    const [user,setUser] = useState(readStoredUser)
    useEffect(() => {
    if (user?.token && user.id) {
      blogService.setToken(user.token);
      window.localStorage.setItem('loggedBlogappUser', JSON.stringify(user));
    } else {
      blogService.setToken(null);
      window.localStorage.removeItem('loggedBlogappUser');
    }
  }, [user]);

   

    
    return (
        <UserContext.Provider value={[user,setUser]}>
            {props.children}
        </UserContext.Provider>
    )

}