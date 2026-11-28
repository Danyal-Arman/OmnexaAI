import { setUserData } from '../redux/userSlice';
import './App.css'
import { getUser } from './features/getUser';
import { Home } from './pages/Home'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'


function App() {
const dispatch = useDispatch();

    useEffect(() => {
      const fetchUser = async()=>{
       const data = await getUser()
       console.log("data", data)
        dispatch(setUserData(data))
      }
      fetchUser() 
    }, [])
  return (
    <Home />
  )
}

export default App
 