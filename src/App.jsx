import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import User from './user'

import Nav from './Nav'
import About from './About'
import Home from './Home'
import Cse from './Cse'
import Section1 from './Section1'
import Section3 from './Section3'
import PersonProvider from './UseCon'
import Section2 from './Section2'
import UseMem from './UseMem'
import Civil from './Civil'
import Electrical from './Electrical'
import Communication from './Comminication'
import Artificial from './Artificial'
import Mechanical from './Mechanical'
import Master from './Master'
import Business from './Business'
import Human from './Human'
import ContactUs from './ContactUs'
import Practice from './Practice'
import Child from './Child'
import LoginForm from './LoginForm'
import ErrorForm from './ErrorForm'
import Ucallback1 from './Ucallback1'
import StopWatch from './StopWatch'

function App() {
  

  return (
    
     <BrowserRouter>
  
   <Section1/>
     <Nav/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/About' element={<About/>} />
        <Route path='/User' element={<User/>}/>
        <Route path='/Cse' element={<Cse/>}/>
        <Route path='/Civil' element={<Civil/>}/>
         <Route path='/eee' element={<Electrical/>}/>
         <Route path='/ece' element={<Communication/>}/>
         <Route path='/ai' element={<Artificial/>}/>
         <Route path='/mech' element={<Mechanical/>}/>
           <Route path='/mca' element={<Master/>}/>
           <Route path='/mba' element={<Business/>}/>
            <Route path='/hs' element={<Human/>}/>
            <Route path='/contact' element={<ContactUs/>}/>
            <Route path='/Practice' element={<Practice/>}/>
             <Route path='/Practice/:id' element={<Child/>}/>
              <Route path='/Ucallback' element={<Ucallback1/>}/>
      </Routes>

     </BrowserRouter>
    
  )
}

export default App
