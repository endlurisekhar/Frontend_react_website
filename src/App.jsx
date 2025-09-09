import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import User from './user'

import Nav from './Nav'
import About from './About'
import Home from './Home'
import Cse from './Cse'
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
import Ucallback1 from './Ucallback1'

function App() {
  

  return (
    
     <BrowserRouter>
  
  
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
