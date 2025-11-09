import React from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import AppNavbar from './components/AppNavbar';
import Home from "./pages/Home"
import About from './pages/About';
import Destination from './pages/Destination';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Footer from './components/Footer';


const App = () => {
  return (
    <>
      <Router>
        <AppNavbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/ahmednagar-to-pune-taxi' element={<Destination />} />
          <Route path='/services' element={<Services />} />
          <Route path='/contact' element={<Contact />} />
        </Routes>
        <Footer />
      </Router>
    </>
  )
}

export default App