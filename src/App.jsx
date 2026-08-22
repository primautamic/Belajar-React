// import { useContext, useState } from 'react'
// import TugasList from './components/TugasList.jsx'
// import { TugasContext } from './context/TugasContext.js'
// import { useToggle } from  './hooks/useToggle.js'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Dashboard from './pages/dashboard'
import { useState } from 'react'
import Login from './pages/Login'
import ProtectedRoute from './pages/ProtectedRoute'



function App () {
    const [isLoggedIn, setIsLoggedIn] = useState(false)

    return (
      <div className='min-h-screen bg-linear-to-br from-blue-50 to-indigo-100'>
          <Navbar isLoggedIn={isLoggedIn} onLogout={() => setIsLoggedIn(false)} />

          <div className='py-10 px-4'>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route 
                path="/dashboard" 
                element={
                  <ProtectedRoute isLoggedin={isLoggedIn}>     
                      <Dashboard />
                  </ProtectedRoute>       
                  } 
                  />
              <Route path="/login" element={<Login onLogin={() => setIsLoggedIn(true)} />} />
              <Route path="*" element={
                <h1 className='text-center text-2xl font-bold text-gray-800'>Halaman tidak ditemukan</h1>
                } />

            </Routes>
          </div>
      </div>
    )
  }

  export default App