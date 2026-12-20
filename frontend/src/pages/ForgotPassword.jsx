
import { useState } from 'react'
import { useLanguage } from '../hooks/useLanguage'
import {
  Sprout,
  ArrowLeft,
  ArrowRight,
  Phone,
  ShieldCheck,
  KeyRound,
  Lock,
  CheckCircle2,
  Eye,
  EyeOff,
} from 'lucide-react'

export default function ForgotPassword() {
  const [language, setLanguage] = useLanguage('hi')
  const [step, setStep] = useState(1)
  const [mobile, setMobile] = useState('')
  const [otp, setOtp] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const isHindi = language === 'hi'

  const t = {
    hi: {
      tagline: 'किसानों के लिए पाला सुरक्षा',
      back: 'लॉगिन पर वापस जाएँ',
      badge: 'खाता सुरक्षा',
      title: 'पासवर्ड रीसेट करें',
      description: 'अपने खाते का एक्सेस वापस पाने के लिए नीचे दिए गए चरण पूरे करें।',
      mobile: 'रजिस्टर्ड मोबाइल नंबर',
      mobilePlaceholder: '10 अंकों का मोबाइल नंबर',
      sendOtp: 'OTP भेजें',
      otpTitle: 'OTP सत्यापन',
      otpDescription: 'आपके रजिस्टर्ड मोबाइल नंबर पर भेजा गया OTP दर्ज करें।',
      otpLabel: '6 अंकों का OTP',
      otpPlaceholder: 'OTP दर्ज करें',
      verify: 'OTP सत्यापित करें',
      resend: 'OTP दोबारा भेजें',
      passwordTitle: 'नया पासवर्ड बनाएँ',
      password: 'नया पासवर्ड',
      passwordPlaceholder: 'नया पासवर्ड दर्ज करें',
      confirm: 'पासवर्ड की पुष्टि करें',
      confirmPlaceholder: 'पासवर्ड दोबारा दर्ज करें',
      reset: 'पासवर्ड बदलें',
      success: 'पासवर्ड सफलतापूर्वक बदल दिया गया!',
      successDescription: 'अब आप अपने नए पासवर्ड से लॉगिन कर सकते हैं।',
      goLogin: 'लॉगिन करें',
      language: 'English',
      passwordMismatch: 'दोनों पासवर्ड मेल नहीं खाते।',
      invalidOtp: 'कृपया 6 अंकों का OTP दर्ज करें।',
      working: 'यह OTP स्क्रीन अभी UI demo है। Backend जोड़ने पर असली OTP भेजा जाएगा।',
    },
    en: {
      tagline: 'Frost Watch for Farmers',
      back: 'Back to login',
      badge: 'Account Security',
      title: 'Reset your password',
      description: 'Complete the following steps to regain access to your account.',
      mobile: 'Registered mobile number',
      mobilePlaceholder: '10-digit mobile number',
      sendOtp: 'Send OTP',
      otpTitle: 'OTP Verification',
      otpDescription: 'Enter the OTP sent to your registered mobile number.',
      otpLabel: '6-digit OTP',
      otpPlaceholder: 'Enter OTP',
      verify: 'Verify OTP',
      resend: 'Resend OTP',
      passwordTitle: 'Create new password',
      password: 'New password',
      passwordPlaceholder: 'Enter new password',
      confirm: 'Confirm password',
      confirmPlaceholder: 'Enter password again',
      reset: 'Reset password',
      success: 'Password changed successfully!',
      successDescription: 'You can now login using your new password.',
      goLogin: 'Go to login',
      language: 'हिंदी',
      passwordMismatch: 'Passwords do not match.',
      invalidOtp: 'Please enter a valid 6-digit OTP.',
      working: 'This OTP screen is currently a UI demo. Real OTP will be sent after backend integration.',
    },
  }[language]

  const inputClass =
    'mt-2 w-full rounded-xl border border-[#dfe5dc] bg-white px-4 py-3.5 text-sm text-[#173f2a] outline-none transition focus:border-[#6a966e] focus:ring-2 focus:ring-[#6a966e]/10'

  const handleSendOtp = (e) => {
    e.preventDefault()
    if (!/^[0-9]{10}$/.test(mobile)) return
    alert(t.working)
    setStep(2)
  }

  const handleVerifyOtp = (e) => {
    e.preventDefault()
    if (!/^[0-9]{6}$/.test(otp)) {
      alert(t.invalidOtp)
      return
    }
    setStep(3)
  }

  const handleResetPassword = (e) => {
    e.preventDefault()

    if (password !== confirmPassword) {
      alert(t.passwordMismatch)
      return
    }

    setStep(4)
  }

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

      <main className="mx-auto flex min-h-[calc(100vh-73px)] max-w-7xl items-center justify-center px-6 py-12">
        <section className="w-full max-w-md">
          <a
            href="#/login"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#526458] hover:text-[#173f2a]"
          >
            <ArrowLeft size={17} />
            {t.back}
          </a>

          <div className="rounded-3xl border border-[#e8e8df] bg-white p-7 shadow-sm sm:p-9">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full bg-[#eaf1e8] px-3 py-2 text-xs font-semibold text-[#28583b]">
              <ShieldCheck size={15} />
              {t.badge}
            </div>

            {step === 4 ? (
              <div className="py-6 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#eaf1e8]">
                  <CheckCircle2 size={34} className="text-[#28583b]" />
                </div>
                <h1 className="mt-6 text-2xl font-bold text-[#173f2a]">
                  {t.success}
                </h1>
                <p className="mt-3 text-sm leading-6 text-[#899489]">
                  {t.successDescription}
                </p>
                <a
                  href="#/login"
                  className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-[#173f2a] px-6 py-4 text-sm font-bold text-white hover:bg-[#28583b]"
                >
                  {t.goLogin}
                  <ArrowRight size={18} />
                </a>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#779078]">
                    Paala Pehra
                  </p>
                  <h1 className="mt-2 text-2xl font-bold text-[#173f2a]">
                    {step === 1
                      ? t.title
                      : step === 2
                        ? t.otpTitle
                        : t.passwordTitle}
                  </h1>
                  <p className="mt-2 text-sm leading-6 text-[#899489]">
                    {step === 1
                      ? t.description
                      : step === 2
                        ? t.otpDescription
                        : t.passwordTitle}
                  </p>
                </div>

                {step === 1 && (
                  <form onSubmit={handleSendOtp} className="space-y-6">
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

                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#173f2a] px-6 py-4 text-sm font-bold text-white hover:bg-[#28583b]"
                    >
                      {t.sendOtp}
                      <ArrowRight size={18} />
                    </button>
                  </form>
                )}

                {step === 2 && (
                  <form onSubmit={handleVerifyOtp} className="space-y-6">
                    <div>
                      <label className="text-sm font-semibold text-[#344d3a]">
                        {t.otpLabel}
                      </label>
                      <div className="relative">
                        <KeyRound size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899489]" />
                        <input
                          type="text"
                          inputMode="numeric"
                          autoComplete="one-time-code"
                          value={otp}
                          onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                          placeholder={t.otpPlaceholder}
                          maxLength={6}
                          className={`${inputClass} pl-11 tracking-[0.3em]`}
                          required
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#173f2a] px-6 py-4 text-sm font-bold text-white hover:bg-[#28583b]"
                    >
                      {t.verify}
                      <ArrowRight size={18} />
                    </button>

                    <button
                      type="button"
                      onClick={() => alert(t.working)}
                      className="w-full text-sm font-bold text-[#28583b] hover:underline"
                    >
                      {t.resend}
                    </button>
                  </form>
                )}

                {step === 3 && (
                  <form onSubmit={handleResetPassword} className="space-y-5">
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
                          minLength={8}
                          className={`${inputClass} pl-11 pr-12`}
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-[#899489]"
                        >
                          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-[#344d3a]">
                        {t.confirm}
                      </label>
                      <div className="relative">
                        <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899489]" />
                        <input
                          type={showConfirmPassword ? 'text' : 'password'}
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder={t.confirmPlaceholder}
                          minLength={8}
                          className={`${inputClass} pl-11 pr-12`}
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-[#899489]"
                        >
                          {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#173f2a] px-6 py-4 text-sm font-bold text-white hover:bg-[#28583b]"
                    >
                      {t.reset}
                      <ArrowRight size={18} />
                    </button>
                  </form>
                )}
              </>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}
