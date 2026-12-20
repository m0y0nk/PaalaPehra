import ForgotPassword from './pages/ForgotPassword'
import { HashRouter, Routes, Route } from 'react-router-dom'
import { useLanguage } from './hooks/useLanguage'

import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import DashboardPage from './pages/DashboardPage'
import Navbar from './components/Navbar'

function App() {
  const [language, setLanguage] = useLanguage('hi')

  return (
    <HashRouter>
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
    </HashRouter>
  )
}

export default App
