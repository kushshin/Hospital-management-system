import { useState } from 'react'

import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomeLayout from './Components/HomeLayout';
import Home from './Pages/Home';
import Login from './Pages/Login';
import Register from './Pages/Register';
import About from './Pages/About';
import PatientDashBoard from './Pages/PatientDetails/PatientDashBoard'
import DoctorDashBoard from './Pages/DoctorDetails/DoctorDashBoard'
import AdminDashBoard from './Pages/AdminDashBoard'

function App() {
  

  return (
    <div>
    <Router>
      <Routes>
        <Route path="/" element={<HomeLayout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/patientDashBoard" element={<PatientDashBoard/>} />
          <Route path="/adminDashBoard" element={<AdminDashBoard/>} />
          <Route path="/doctorDashBoard" element={<DoctorDashBoard/>} />
          
        </Route>
      </Routes>
    </Router>
    </div>
  )
}

export default App
