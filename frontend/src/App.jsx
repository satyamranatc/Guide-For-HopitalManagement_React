import React from 'react'
import {BrowserRouter,Routes,Route} from "react-router-dom"

import NavBar from './components/NavBar.jsx'
import Fotter from './components/Fotter.jsx'

import Home from './pages/Home.jsx'
import Doctors from './pages/Doctors.jsx'
import Patients from './pages/Patients.jsx'
import Dicease from './pages/Dicease.jsx'
import DoctorDetails from './pages/DoctorDetails.jsx'

export default function App() {
  return (
    <div>
      <BrowserRouter>
        <NavBar/>
        
          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/doctors' element={<Doctors/>}/>
            <Route path='/doctors/:id/details' element={<DoctorDetails/>}/>
            <Route path='/patients' element={<Patients/>}/>
            <Route path='/dicease' element={<Dicease/>}/>
            
          
          </Routes>

        <Fotter/>

      </BrowserRouter>
    </div>
  )
}
