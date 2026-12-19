import ForgotPassword from './pages/ForgotPassword'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState } from 'react'

import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import DashboardPage from './pages/DashboardPage'
import Navbar from './components/Navbar'

function App() {
  const [language, setLanguage] = useState('hi')

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Navbar
                language={language}
                setLanguage={setLanguage}
              />
              <Home language={language} />
            </>
          }
        />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
