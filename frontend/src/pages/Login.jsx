
import { useState } from 'react'
import { useLanguage } from '../hooks/useLanguage'
import { useNavigate } from 'react-router-dom'
import {
  Sprout,
  ArrowRight,
  ArrowLeft,
  Phone,
  Lock,
  ShieldCheck,
  Eye,
  EyeOff,
  KeyRound,
} from 'lucide-react'

export default function Login() {
  const navigate = useNavigate()
  const [language, setLanguage] = useLanguage('hi')
  const [mobile, setMobile] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [showPassword, setShowPassword] = useState(false)

  const isHindi = language === 'hi'

  const t = {
    hi: {
      tagline: 'किसानों के लिए पाला सुरक्षा',
      back: 'होम पेज पर जाएँ',
      badge: 'किसान लॉगिन',
      title: 'वापसी पर स्वागत है!',
      description: 'अपने खेत की जानकारी और पाले की चेतावनियाँ देखने के लिए लॉगिन करें।',
      mobile: 'मोबाइल नंबर',
      mobilePlaceholder: '10 अंकों का मोबाइल नंबर दर्ज करें',
      password: 'पासवर्ड',
      passwordPlaceholder: 'अपना पासवर्ड दर्ज करें',
      remember: 'मुझे लॉगिन रखें',
      forgot: 'पासवर्ड भूल गए?',
      submit: 'लॉगिन करें',
      noAccount: 'क्या आपका खाता नहीं है?',
      register: 'नया खाता बनाएँ',
      language: 'English',
      security: 'आपकी जानकारी सुरक्षित रखी जाती है।',
      slogan: 'आपकी फसल, हमारी प्राथमिकता।',
      sloganDescription: 'समय पर चेतावनी पाएं और अपनी फसल को पाले से सुरक्षित रखें।',
      loginHeading: 'अपने खाते में लॉगिन करें',
      working: 'लॉगिन UI तैयार है। बैकएंड जल्द जोड़ा जाएगा।',
    },
    en: {
      tagline: 'Frost Watch for Farmers',
      back: 'Back to home',
      badge: 'Farmer Login',
      title: 'Welcome back!',
      description: 'Login to view your farm information and frost alerts.',
      mobile: 'Mobile number',
      mobilePlaceholder: 'Enter your 10-digit mobile number',
      password: 'Password',
      passwordPlaceholder: 'Enter your password',
      remember: 'Keep me logged in',
      forgot: 'Forgot password?',
      submit: 'Login',
      noAccount: "Don't have an account?",
      register: 'Create account',
      language: 'हिंदी',
      security: 'Your information is kept secure.',
      slogan: 'Your harvest, our priority.',
      sloganDescription: 'Get timely alerts and protect your crops from frost.',
      loginHeading: 'Login to your account',
      working: 'Login UI is ready. Backend integration coming soon.',
    },
  }[language]

  const handleSubmit = (e) => {
    e.preventDefault()
    const existing = localStorage.getItem('paalaPehraFarmer')
    if (!existing) {
      localStorage.setItem(
        'paalaPehraFarmer',
        JSON.stringify({ phone: mobile, plotId: 'plot-01', crop: 'potato' })
      )
    }
    navigate('/dashboard')
  }

  const inputClass =
    'mt-2 w-full rounded-xl border border-[#dfe5dc] bg-white px-4 py-3.5 text-sm text-[#173f2a] outline-none transition focus:border-[#6a966e] focus:ring-2 focus:ring-[#6a966e]/10'

  return (
    <div className="min-h-screen bg-[#faf9f5]">
      <header className="border-b border-[#e8e8df] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#173f2a] text-white">
              <Sprout size={24} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#173f2a]">Paala Pehra</h2>
              <p className="text-xs text-[#899489]">{t.tagline}</p>
            </div>
          </a>

          <button
            onClick={() => setLanguage(isHindi ? 'en' : 'hi')}
            className="rounded-lg border border-[#dfe5dc] px-4 py-2 text-sm font-semibold text-[#173f2a] hover:bg-[#f3f6ef]"
          >
            {t.language}
          </button>
        </div>
      </header>

      <main className="mx-auto grid min-h-[calc(100vh-73px)] max-w-7xl items-center gap-12 px-6 py-12 lg:grid-cols-2">
        <section className="hidden lg:block">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#eaf1e8] px-4 py-2 text-sm font-semibold text-[#28583b]">
            <ShieldCheck size={17} />
            {t.badge}
          </div>

          <h1 className="max-w-xl text-5xl font-bold leading-tight text-[#173f2a]">
            {t.title}
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-[#687568]">
            {t.description}
          </p>

          <div className="mt-10 rounded-2xl bg-[#edf2e9] p-8">
            <Sprout size={48} className="text-[#28583b]" />
            <p className="mt-5 text-xl font-semibold text-[#173f2a]">
              {t.slogan}
            </p>
            <p className="mt-2 text-sm leading-7 text-[#687568]">
              {t.sloganDescription}
            </p>
          </div>
        </section>

        <section className="mx-auto w-full max-w-md">
          <a
            href="#/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#526458] hover:text-[#173f2a]"
          >
            <ArrowLeft size={17} />
            {t.back}
          </a>

          <div className="rounded-3xl border border-[#e8e8df] bg-white p-7 shadow-sm sm:p-9">
            <div className="mb-7 lg:hidden">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#eaf1e8] px-3 py-2 text-xs font-semibold text-[#28583b]">
                <ShieldCheck size={15} />
                {t.badge}
              </div>
              <h1 className="text-3xl font-bold text-[#173f2a]">{t.title}</h1>
            </div>

            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-wider text-[#779078]">
                Paala Pehra
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#173f2a]">
                {t.loginHeading}
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#899489]">
                {t.description}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-sm font-semibold text-[#344d3a]">
                  {t.mobile}
                </label>
                <div className="relative">
                  <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899489]" />
                  <input
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                    placeholder={t.mobilePlaceholder}
                    pattern="[0-9]{10}"
                    maxLength={10}
                    className={`${inputClass} pl-11`}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-[#344d3a]">
                  {t.password}
                </label>
                <div className="relative">
                  <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899489]" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t.passwordPlaceholder}
                    minLength={6}
                    className={`${inputClass} pl-11 pr-12`}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#899489]"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-[#526458]">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 accent-[#28583b]"
                  />
                  {t.remember}
                </label>

                <a
                  href="#/forgot-password"
                  className="inline-flex items-center gap-1 text-sm font-bold text-[#28583b] hover:underline"
                >
                  <KeyRound size={14} />
                  {t.forgot}
                </a>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#173f2a] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#28583b]"
              >
                {t.submit}
                <ArrowRight size={18} />
              </button>
            </form>

            <div className="mt-7 border-t border-[#edf0e9] pt-6 text-center">
              <p className="text-sm text-[#687568]">
                {t.noAccount}{' '}
                <a href="#/register" className="font-bold text-[#28583b] hover:underline">
                  {t.register}
                </a>
              </p>
            </div>
          </div>

          <p className="mt-6 flex items-center justify-center gap-2 text-xs text-[#899489]">
            <ShieldCheck size={15} />
            {t.security}
          </p>
        </section>
      </main>
    </div>
  )
}
