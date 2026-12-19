
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Login from './pages/Login'
import Navbar from './components/Navbar'
import Home from './pages/Home'

import Register from './pages/Register'

function App() {
  const [language, setLanguage] = useState('hi')

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Navbar language={language} setLanguage={setLanguage} />
              <Home language={language} />
            </>
          }
        />

<Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard route will be connected after integration */}
      </Routes>
    </BrowserRouter>
  )
}

export default App
