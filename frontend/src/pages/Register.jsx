
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Sprout,
  ArrowRight,
  ArrowLeft,
  User,
  MapPin,
  Leaf,
  Phone,
  ShieldCheck,
} from 'lucide-react'

const LOCATION_COORDS = {
  aligarh: { lat: 27.8974, lon: 78.088 },
  agra: { lat: 27.1767, lon: 78.0081 },
  mathura: { lat: 27.4924, lon: 77.6737 },
  meerut: { lat: 28.9845, lon: 77.7064 },
  lucknow: { lat: 26.8467, lon: 80.9462 },
  kanpur: { lat: 26.4499, lon: 80.3319 },
  varanasi: { lat: 25.3176, lon: 82.9739 },
  ludhiana: { lat: 30.901, lon: 75.8573 },
  amritsar: { lat: 31.634, lon: 74.8723 },
  jalandhar: { lat: 31.326, lon: 75.5762 },
  karnal: { lat: 29.6857, lon: 76.9905 },
  hisar: { lat: 29.1492, lon: 75.7217 },
  rohtak: { lat: 28.8955, lon: 76.6066 },
  jaipur: { lat: 26.9124, lon: 75.7873 },
  sikar: { lat: 27.6094, lon: 75.1398 },
  bikaner: { lat: 28.0229, lon: 73.3119 },
  'uttar pradesh': { lat: 27.8974, lon: 78.088 },
  punjab: { lat: 30.901, lon: 75.8573 },
  haryana: { lat: 29.1492, lon: 75.7217 },
  rajasthan: { lat: 26.9124, lon: 75.7873 },
  bihar: { lat: 25.5941, lon: 85.1376 },
  'madhya pradesh': { lat: 23.2599, lon: 77.4126 },
  delhi: { lat: 28.6139, lon: 77.209 },
  uttarakhand: { lat: 30.3165, lon: 78.0322 },
  'himachal pradesh': { lat: 31.1048, lon: 77.1734 },
}

function resolveLocationCoords(district, state) {
  const d = (district || '').trim().toLowerCase()
  const s = (state || '').trim().toLowerCase()
  return LOCATION_COORDS[d] || LOCATION_COORDS[s] || LOCATION_COORDS.aligarh
}

export default function Register() {
    const navigate = useNavigate()
    const [language, setLanguage] = useState('hi')
const isHindi = language === 'hi'

  const translations = {
    hi: {
      tagline: 'किसानों के लिए पाला सुरक्षा',
      back: 'होम पेज पर जाएँ',
      badge: 'पाला पहरा से जुड़ें',
      heroTitle: 'आइए बचाएँ',
      heroHighlight: 'आपकी फसल।',
      heroDescription: 'समय पर पाले की चेतावनी, मौसम की जानकारी और फसल सुरक्षा संबंधी उपयोगी सलाह पाने के लिए अपना किसान खाता बनाएँ।',
      voiceTitle: 'हिंदी में आवाज़ से चेतावनी',
      voiceDescription: 'ज़रूरी सलाह अपनी भाषा में सुनें।',
      formLabel: 'किसान पंजीकरण',
      formTitle: 'अपना खाता बनाएँ',
      formDescription: 'शुरू करने के लिए अपनी जानकारी भरें।',
      personal: 'व्यक्तिगत जानकारी',
      name: 'पूरा नाम',
      namePlaceholder: 'अपना पूरा नाम दर्ज करें',
      phone: 'मोबाइल नंबर',
      phonePlaceholder: '10 अंकों का मोबाइल नंबर दर्ज करें',
      password: 'पासवर्ड बनाएँ',
      passwordPlaceholder: 'कम से कम 6 अक्षर दर्ज करें',
      location: 'खेत का स्थान',
      state: 'राज्य',
      statePlaceholder: 'जैसे उत्तर प्रदेश',
      district: 'ज़िला',
      districtPlaceholder: 'अपना ज़िला दर्ज करें',
      village: 'गाँव / कस्बा',
      villagePlaceholder: 'अपने गाँव या कस्बे का नाम दर्ज करें',
      farm: 'खेत की जानकारी',
      crop: 'मुख्य फसल',
      cropPlaceholder: 'फसल चुनें',
      mustard: 'सरसों',
      potato: 'आलू',
      wheat: 'गेहूँ',
      peas: 'मटर',
      other: 'अन्य',
      farmSize: 'खेत का आकार (एकड़)',
      farmSizePlaceholder: 'जैसे 2.5',
      submit: 'किसान खाता बनाएँ',
      agreement: 'पंजीकरण करके आप Paala Pehra से मौसम संबंधी चेतावनियाँ प्राप्त करने के लिए सहमत हैं।',
      success: 'पंजीकरण फॉर्म सफलतापूर्वक काम कर रहा है! जल्द ही बैकएंड जोड़ा जाएगा।',
    },

    en: {
      tagline: 'Frost Watch for Farmers',
      back: 'Back to home',
      badge: 'Join Paala Pehra',
      heroTitle: "Let's protect",
      heroHighlight: 'your harvest.',
      heroDescription: 'Create your farmer account to receive timely frost warnings, weather updates and helpful crop protection advisories.',
      voiceTitle: 'Simple voice alerts',
      voiceDescription: 'Important advisories in Hindi.',
      formLabel: 'Farmer Registration',
      formTitle: 'Create your account',
      formDescription: 'Fill in your details to get started.',
      personal: 'Personal details',
      name: 'Full name',
      namePlaceholder: 'Enter your full name',
      phone: 'Mobile number',
      phonePlaceholder: 'Enter 10-digit mobile number',
      password: 'Create password',
      passwordPlaceholder: 'Enter at least 6 characters',
      location: 'Farm location',
      state: 'State',
      statePlaceholder: 'e.g. Uttar Pradesh',
      district: 'District',
      districtPlaceholder: 'Enter district',
      village: 'Village / Town',
      villagePlaceholder: 'Enter village or town name',
      farm: 'Farm details',
      crop: 'Primary crop',
      cropPlaceholder: 'Select crop',
      mustard: 'Mustard (Sarson)',
      potato: 'Potato (Aloo)',
      wheat: 'Wheat (Gehu)',
      peas: 'Peas (Matar)',
      other: 'Other',
      farmSize: 'Farm size (acres)',
      farmSizePlaceholder: 'e.g. 2.5',
      submit: 'Create farmer account',
      agreement: 'By registering, you agree to receive weather-related advisories from Paala Pehra.',
      success: 'Registration form working! Backend integration coming next.',
    },
  }

  const t = translations[language]

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    password: '',
    state: '',
    district: '',
    village: '',
    crop: '',
    farmSize: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const rawCrop = (formData.crop || '').trim().toLowerCase()
    const normalizedCrop = ['potato', 'mustard', 'wheat', 'peas', 'other'].includes(rawCrop)
      ? rawCrop
      : 'potato'
    const locationParts = [formData.village, formData.district, formData.state].filter(Boolean)
    const digits = (formData.phone || '').replace(/\D/g, '')
    const plotId = digits.length >= 4 ? `plot-${digits.slice(-4)}` : 'plot-01'
    const coords = resolveLocationCoords(formData.district, formData.state)
    const profile = {
      ...formData,
      crop: normalizedCrop,
      plotId,
      lat: coords.lat,
      lon: coords.lon,
      locationLabel: locationParts.join(', ') || 'Aligarh, Uttar Pradesh',
    }
    localStorage.setItem('paalaPehraFarmer', JSON.stringify(profile))
    navigate('/dashboard')
  }

  const inputClass =
    'mt-2 w-full rounded-xl border border-[#dfe5dc] bg-white px-4 py-3.5 text-sm text-[#173f2a] outline-none transition focus:border-[#6a966e] focus:ring-2 focus:ring-[#6a966e]/10'

  const labelClass =
    'text-sm font-semibold text-[#344d3a]'

  return (
    <div className="min-h-screen bg-[#faf9f5]">

      {/* TOP BAR */}
      <header className="border-b border-[#e8e8df] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#173f2a] text-white">
              <Sprout size={24} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#173f2a]">Paala Pehra</h2>
              <p className="text-[10px] uppercase tracking-widest text-[#819083]">
                Frost Watch for Farmers
              </p>
            </div>
          </a>
            <button
  onClick={() => setLanguage(isHindi ? 'en' : 'hi')}
  className="rounded-full border border-[#dfe5dc] px-5 py-2 text-sm font-bold text-[#173f2a] hover:bg-[#edf3e9]"
>
  {isHindi ? 'English' : 'हिन्दी'}
</button>
          <a href="#/" className="flex items-center gap-2 text-sm font-semibold text-[#526458] hover:text-[#173f2a]">
            <ArrowLeft size={16} />
            {t.back}
          </a>
        </div>
      </header>

      {/* REGISTRATION CONTENT */}
      <main className="mx-auto grid max-w-7xl gap-12 px-6 py-12 lg:grid-cols-[0.8fr_1.2fr] lg:py-20">

        {/* LEFT PANEL */}
        <div className="flex flex-col justify-center">
          <div className="inline-flex w-fit items-center gap-2 rounded-full bg-[#edf3e9] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#38734c]">
            <ShieldCheck size={15} />
            {t.badge}
          </div>

          <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight text-[#173f2a] sm:text-5xl">
            {t.heroTitle}
            <span className="block text-[#709875]">{t.heroHighlight}.</span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-8 text-[#788579]">
            {t.heroDescription}
          </p>

          <div className="mt-10 overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=85"
              alt="Agricultural field"
              className="h-64 w-full object-cover"
            />
          </div>

          <div className="mt-6 flex items-center gap-3 rounded-2xl border border-[#e6e9df] bg-white p-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf3e9] text-[#477b4f]">
              <Phone size={21} />
            </div>
            <div>
              <p className="text-sm font-bold text-[#173f2a]">
                {t.voiceTitle}
              </p>
              <p className="mt-1 text-xs text-[#819083]">
                {t.voiceDescription}.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="rounded-3xl border border-[#e7e9e0] bg-white p-6 shadow-xl shadow-[#173f2a]/5 sm:p-10">

          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[2px] text-[#739778]">
              {t.formLabel}
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#173f2a]">
              {t.formTitle}
            </h2>
            <p className="mt-2 text-sm text-[#879489]">
              {t.formDescription}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">

            {/* PERSONAL DETAILS */}
            <section>
              <div className="mb-5 flex items-center gap-2 border-b border-[#edf0e9] pb-3">
                <User size={18} className="text-[#5e8b65]" />
                <h3 className="font-bold text-[#173f2a]">
                  {t.personal}
                </h3>
              </div>

              <div className="space-y-5">

                <div>
                  <label className={labelClass}>{t.name}</label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t.namePlaceholder}
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>{t.phone}</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={t.phonePlaceholder}
                    pattern="[0-9]{10}"
                    maxLength={10}
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>{t.password}</label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder={t.passwordPlaceholder}
                    minLength={6}
                    className={inputClass}
                    required
                  />
                </div>

              </div>
            </section>

            {/* FARM LOCATION */}
            <section>
              <div className="mb-5 flex items-center gap-2 border-b border-[#edf0e9] pb-3">
                <MapPin size={18} className="text-[#5e8b65]" />
                <h3 className="font-bold text-[#173f2a]">
                  {t.location}
                </h3>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label className={labelClass}>{t.state}</label>
                  <input
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    placeholder={t.statePlaceholder}
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>{t.district}</label>
                  <input
                    name="district"
                    value={formData.district}
                    onChange={handleChange}
                    placeholder={t.districtPlaceholder}
                    className={inputClass}
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>{t.village}</label>
                  <input
                    name="village"
                    value={formData.village}
                    onChange={handleChange}
                    placeholder={t.villagePlaceholder}
                    className={inputClass}
                    required
                  />
                </div>

              </div>
            </section>

            {/* FARM DETAILS */}
            <section>
              <div className="mb-5 flex items-center gap-2 border-b border-[#edf0e9] pb-3">
                <Leaf size={18} className="text-[#5e8b65]" />
                <h3 className="font-bold text-[#173f2a]">
                  {t.farm}
                </h3>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label className={labelClass}>{t.crop}</label>
                  <select
                    name="crop"
                    value={formData.crop}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  >
                    <option value="">{t.cropPlaceholder}</option>
                    <option value="Mustard">{t.mustard}</option>
                    <option value="Potato">{t.potato}</option>
                    <option value="Wheat">{t.wheat}</option>
                    <option value="Peas">{t.peas}</option>
                    <option value="Other">{t.other}</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>{t.farmSize}</label>
                  <input
                    type="number"
                    name="farmSize"
                    value={formData.farmSize}
                    onChange={handleChange}
                    placeholder={t.farmSizePlaceholder}
                    min="0.1"
                    step="0.1"
                    className={inputClass}
                    required
                  />
                </div>

              </div>
            </section>

            {/* SUBMIT */}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#173f2a] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#28583b]"
            >
              {t.submit}
              <ArrowRight size={18} />
            </button>

            <p className="text-center text-xs leading-6 text-[#899489]">
              {t.agreement}
            </p>

          </form>
        </div>
      </main>
    </div>
  )
}
