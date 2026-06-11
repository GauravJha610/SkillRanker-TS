import './App.css'
import {Routes,Route} from 'react-router-dom'
import Login from './modules/auth/pages/Login'
import Home from './modules/home/pages/Home'

function App() {

  return (
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/login' element={<Login/>}/>
    </Routes>
  )
}

export default App
