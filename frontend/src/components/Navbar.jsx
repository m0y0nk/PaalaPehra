
import { useState } from 'react'
import { Sprout, ArrowUpRight, Menu, X } from 'lucide-react'

export default function Navbar({ language, setLanguage }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const isHindi = language === 'hi'

  const closeMenu = () => setMenuOpen(false)

  const scrollToSection = (id) => (e) => {
    e.preventDefault()
    closeMenu()
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-[#e8e8df] bg-[#faf9f5]/95 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">

        {/* Logo */}
        <a href="#/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#173f2a] text-white">
            <Sprout size={25} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#173f2a]">
              Paala Pehra
            </h2>
            <p className="text-[10px] uppercase tracking-[2px] text-[#78917e]">
              Frost Watch for Farmers
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <a href="#home" onClick={scrollToSection('home')} className="text-sm font-medium text-[#526458] hover:text-[#173f2a]">
            {isHindi ? 'होम' : 'Home'}
          </a>
          <a href="#features" onClick={scrollToSection('features')} className="text-sm font-medium text-[#526458] hover:text-[#173f2a]">
            {isHindi ? 'विशेषताएँ' : 'Features'}
          </a>
          <a href="#how-it-works" onClick={scrollToSection('how-it-works')} className="text-sm font-medium text-[#526458] hover:text-[#173f2a]">
            {isHindi ? 'यह कैसे काम करता है' : 'How it works'}
          </a>
          <a href="#about" onClick={scrollToSection('about')} className="text-sm font-medium text-[#526458] hover:text-[#173f2a]">
            {isHindi ? 'हमारे बारे में' : 'About'}
          </a>
        </div>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-5 md:flex">
          <button
            onClick={() => setLanguage(isHindi ? 'en' : 'hi')}
            className="rounded-full border border-[#dfe5dc] px-4 py-2 text-sm font-bold text-[#173f2a] hover:bg-[#edf3e9]"
          >
            {isHindi ? 'English' : 'हिन्दी'}
          </button>

          <a href="#/login" className="text-sm font-semibold text-[#173f2a]">
            {isHindi ? 'लॉग इन' : 'Log in'}
          </a>

          <a
            href="#/register"
            className="flex items-center gap-2 rounded-full bg-[#173f2a] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#28583b]"
          >
            {isHindi ? 'शुरू करें' : 'Get Started'}
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-xl p-2 text-[#173f2a] hover:bg-[#edf3e9] md:hidden"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t border-[#e8e8df] bg-[#faf9f5] px-6 py-5 md:hidden">
          <div className="flex flex-col gap-5">

            <a href="#home" onClick={scrollToSection('home')} className="font-medium text-[#526458]">
              {isHindi ? 'होम' : 'Home'}
            </a>

            <a href="#features" onClick={scrollToSection('features')} className="font-medium text-[#526458]">
              {isHindi ? 'विशेषताएँ' : 'Features'}
            </a>

            <a href="#how-it-works" onClick={scrollToSection('how-it-works')} className="font-medium text-[#526458]">
              {isHindi ? 'यह कैसे काम करता है' : 'How it works'}
            </a>

            <a href="#about" onClick={scrollToSection('about')} className="font-medium text-[#526458]">
              {isHindi ? 'हमारे बारे में' : 'About'}
            </a>

            <div className="flex items-center justify-between border-t border-[#e8e8df] pt-4">
              <button
                onClick={() => setLanguage(isHindi ? 'en' : 'hi')}
                className="rounded-full border border-[#dfe5dc] px-4 py-2 text-sm font-bold text-[#173f2a]"
              >
                {isHindi ? 'English' : 'हिन्दी'}
              </button>

              <a href="#/login" onClick={closeMenu} className="text-sm font-semibold text-[#173f2a]">
                {isHindi ? 'लॉग इन' : 'Log in'}
              </a>
            </div>

            <a
              href="#/register"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 rounded-full bg-[#173f2a] px-5 py-3 text-sm font-semibold text-white"
            >
              {isHindi ? 'शुरू करें' : 'Get Started'}
              <ArrowUpRight size={16} />
            </a>

          </div>
        </div>
      )}
    </nav>
  )
}
