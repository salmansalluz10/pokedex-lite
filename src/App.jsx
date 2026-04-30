import './App.css'
import { Route, Routes } from 'react-router-dom'
import LandingPage from './Pages/LandingPage'
import Home from './Pages/Home'
import Favourites from './Pages/Favourites'

function App() {
  

  return (
    <>
     <Routes>
      <Route path='/' element={<LandingPage/>}/>
      <Route path='/home' element={<Home/>}/>
      <Route path='/favourites' element={<Favourites/>}/>
     </Routes>
    </>
  )
}

export default App
