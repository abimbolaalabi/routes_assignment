
import { RouterProvider } from 'react-router-dom'
import './App.css'
import { router } from './Router'
import Login from './pages/Login'
import SignUp from './pages/SignUp'


function App() {
  return (
<RouterProvider router={router}/>
  )
}

export default App
