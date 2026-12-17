import { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Register from './pages/Register'

function App() {
  const [language, setLanguage] = useState('hi')
  const path = window.location.pathname

  if (path === '/register') {
    return <Register />
  }

  return (
    <>
      <Navbar language={language} setLanguage={setLanguage} />
      <Home language={language} />
    </>
  )
}

export default App