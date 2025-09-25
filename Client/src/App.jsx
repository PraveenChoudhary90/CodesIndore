
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Layout from './Layout'
import Home from './Pages/Home'
import Signup from './Pages/Signup'
import Login from './Pages/Login'
import DisplayUser from './Pages/DisplayUser'

function App() {
 

  return (
    <>
   <BrowserRouter>
   <Routes>
    <Route path='/' element={<Layout/>}>
    <Route index element={<Home/>}/>
    <Route path='home' element={<Home/>}/>
    <Route path='sign' element={<Signup/>}/>
    <Route path='login' element={<Login/>}/>
    <Route path='display' element={<DisplayUser/>}/>
    </Route>
   </Routes>
   </BrowserRouter>
    </>
  )
}

export default App
