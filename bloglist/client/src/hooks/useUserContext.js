import {useContext} from 'react'
import UserContext from '../utils/UserContext'

const useUserContext = () => useContext(UserContext)

export default useUserContext