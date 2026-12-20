
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Sprout,
  Volume2,
  Thermometer,
  CloudSun,
  MapPin,
} from 'lucide-react'

export default function Home({language}) {
    const isHindi = language === 'hi'
  return (
    <main className="bg-[#faf9f5] text-[#173f2a]">

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:px-10 lg:py-24">

        {/* LEFT CONTENT */}
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#dce8dc] bg-[#edf3e9] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#38734c]">
            <span className="h-2 w-2 rounded-full bg-green-600" />
            {isHindi ? 'हर फसल की स्मार्ट सुरक्षा' : 'Smart protection for every harvest'}
          </div>

          <h1 className="mt-7 text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
            {isHindi ? 'अपनी फसल बचाएँ।' : 'Protect your crops.'}
            <span className="mt-2 block text-[#6a966e]">
              {isHindi ? 'पाला पड़ने से पहले।' : 'Before frost strikes.'}
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-[#66766a] sm:text-lg">
  {isHindi
    ? 'अचानक पड़ने वाला पाला आपकी मेहनत पर पानी फेर सकता है। पाला पहरा मौसम के आधार पर चेतावनी और आसान सलाह देकर किसानों को पहले से तैयार रहने में मदद करता है।'
    : 'Unexpected frost can put your hard work at risk. Paala Pehra helps farmers stay one step ahead with weather-based warnings and simple guidance in Hindi.'}
</p>
          

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#/register"
              className="flex items-center gap-3 rounded-full bg-[#173f2a] px-7 py-4 text-sm font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#28583b]"
            >
              {isHindi ? 'अपने खेत को सुरक्षित करें' : 'Protect your farm'} <ArrowRight size={18} />
            </a>

            <a
              href="#how-it-works"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="flex items-center gap-2 rounded-full border border-[#d9dfd5] px-7 py-4 text-sm font-bold text-[#294d35] hover:bg-[#edf3e9]"
            >
              {isHindi ? 'जानें यह कैसे काम करता है' : 'Discover how it works'}
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-10 border-t border-[#e5e7de] pt-7">
            <div>
              <p className="text-2xl font-bold">24/7</p>
              <p className="mt-1 text-xs text-[#819083]">{isHindi ? 'मौसम की जानकारी' : 'Weather awareness'}</p>
            </div>

            <div>
              <p className="text-2xl font-bold">Hindi</p>
              <p className="mt-1 text-xs text-[#819083]">{isHindi ? 'आवाज़ में सलाह' : 'Voice advisories'}</p>
            </div>

            <div>
              <p className="text-2xl font-bold">Early</p>
              <p className="mt-1 text-xs text-[#819083]">{isHindi ? 'पाले के जोखिम की जानकारी' : 'Risk awareness'}</p>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE AND ALERT CARD */}
        <div className="relative">
          <div className="overflow-hidden rounded-[30px] border-[8px] border-white shadow-2xl shadow-[#173f2a]/10">

            <img
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85"
              alt="Agricultural fields"
              className="h-[440px] w-full object-cover"
            />

            <div className="absolute inset-0 rounded-[30px] bg-gradient-to-t from-[#102b1b]/50 via-transparent to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white p-5 shadow-xl">

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-bold">
                  <ShieldCheck size={19} className="text-green-700" />
                  {isHindi ? 'पाला पहरा चेतावनी' : 'Paala Pehra Alert'}
                </div>

                <span className="rounded-full bg-[#fff1df] px-3 py-1 text-[10px] font-bold text-[#a86b23]">
                  {isHindi ? 'नमूना' : 'SAMPLE PREVIEW'}
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500">
                    {isHindi ? 'अनुमानित मौसम पूर्वानुमान' : 'Illustrative forecast'}
                  </p>

                  <p className="mt-1 text-3xl font-bold text-[#173f2a]">
                    2°C
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    {isHindi ? 'पाला पड़ने की संभावना' : 'Potential frost conditions'}
                  </p>
                </div>

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#edf3e9] text-green-700">
                  <Thermometer size={29} />
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 border-t border-gray-100 pt-4 text-xs font-medium text-green-800">
                <Volume2 size={17} />
                {isHindi ? 'हिंदी आवाज़ में सलाह का नमूना' : 'Hindi voice advisory preview'}
                <ArrowUpRight size={15} className="ml-auto" />
              </div>

            </div>
          </div>

          <div className="absolute -left-5 top-12 hidden items-center gap-3 rounded-2xl bg-white p-4 shadow-xl md:flex">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf3e9] text-green-700">
              <Sprout size={23} />
            </div>

            <div>
              <p className="text-xs font-bold">{isHindi ? 'फसल की सुरक्षा' : 'Crop protection'}</p>
              <p className="mt-1 text-[10px] text-gray-500">
                 {isHindi ? 'हर कदम पर रहें आगे' : 'Stay one step ahead'}
              </p>
            </div>
          </div>
        </div>

      </section>
      

      {/* FEATURES SECTION */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-24 lg:px-10">

        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[3px] text-[#739778]">
            {isHindi ? 'हमारी सुविधाएँ' : 'WHAT WE OFFER'}
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
  {isHindi ? (
    <>एक छोटी सी चेतावनी <span className="text-[#709875]">बड़ी फसल बचा सकती है।</span></>
  ) : (
    <>A little warning can <span className="text-[#709875]">protect a lot.</span></>
  )}
</h2>

          <p className="mt-5 leading-7 text-[#788579]">
            {isHindi
  ? 'बदलते सर्दियों के मौसम के लिए किसानों को तैयार रखने वाली सरल तकनीक।'
  : 'Simple technology that helps farmers prepare for changing winter conditions.'}
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">

          <div className="rounded-3xl border border-[#e8e9df] bg-white p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#edf3e9] text-[#4e8056]">
              <CloudSun size={26} />
            </div>
            <p className="mt-7 text-xs font-bold tracking-widest text-[#a3afa0]">01</p>
            <h3 className="mt-3 text-xl font-bold">{isHindi ? 'मौसम की निगरानी' : 'Weather Monitoring'}</h3>
            <p className="mt-4 text-sm leading-7 text-[#788579]">
              {isHindi
  ? 'अपने खेत के स्थान के अनुसार रोज़ाना मौसम का पूर्वानुमान जानें।'
  : 'Stay informed with daily weather forecasts for your farm location.'}
            </p>
          </div>

          <div className="rounded-3xl border border-[#e8e9df] bg-white p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#edf3e9] text-[#4e8056]">
              <ShieldCheck size={26} />
            </div>
            <p className="mt-7 text-xs font-bold tracking-widest text-[#a3afa0]">02</p>
            <h3 className="mt-3 text-xl font-bold">{isHindi ? 'पाले की समय पर चेतावनी' : 'Early Frost Warnings'}</h3>
            <p className="mt-4 text-sm leading-7 text-[#788579]">
              {isHindi
  ? 'जब मौसम में आपकी फसल के लिए पाले का खतरा हो, तो तुरंत सूचना पाएँ।'
  : 'Get notified when forecasts indicate potential frost risk to your crops.'}
            </p>
          </div>

          <div className="rounded-3xl border border-[#e8e9df] bg-white p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#edf3e9] text-[#4e8056]">
              <Volume2 size={26} />
            </div>
            <p className="mt-7 text-xs font-bold tracking-widest text-[#a3afa0]">03</p>
            <h3 className="mt-3 text-xl font-bold">{isHindi ? 'हिंदी में आवाज़ से चेतावनी' : 'Hindi Voice Alerts'}</h3>
            <p className="mt-4 text-sm leading-7 text-[#788579]">
              {isHindi
  ? 'अपनी भाषा में आसान और समझने योग्य आवाज़ के संदेश पाएँ।'
  : 'Receive simple, easy-to-understand voice advisories in Hindi.'}
            </p>
          </div>

        </div>
      </section>


      {/* HOW IT WORKS SECTION */}
      <section id="how-it-works" className="bg-[#173f2a] px-6 py-24 text-white">
        <div className="mx-auto max-w-7xl lg:px-10">

          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[3px] text-[#a8c6a6]">
              {isHindi ? 'आसान प्रक्रिया' : 'SIMPLE BY DESIGN'}
            </p>

            <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
              From forecast to
              <span className="text-[#a9c99f]"> farm protection.</span>
            </h2>

            <p className="mt-5 leading-7 text-[#c0d0c2]">
              {isHindi
  ? 'एक सरल प्रक्रिया जो किसानों को सही समय पर जानकारी और कार्रवाई के लिए तैयार रखती है।'
  : 'A straightforward process that keeps farmers informed and ready to act.'}
            </p>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-3">

            <div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#b9d5ac]">
                <MapPin size={25} />
              </div>
              <p className="mt-7 text-xs font-bold tracking-widest text-[#9dbb9b]">
                {isHindi ? 'चरण 01' : 'STEP 01'}
              </p>
              <h3 className="mt-3 text-xl font-bold">{isHindi ? 'अपने खेत की जानकारी दें' : 'Add your farm'}</h3>
              <p className="mt-3 max-w-xs text-sm leading-7 text-[#c0d0c2]">
               {isHindi
  ? 'अपना स्थान और उगाई जाने वाली फसलों की जानकारी दर्ज करें।'
  : 'Register your location and the crops you grow.'}
              </p>
            </div>

            <div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#b9d5ac]">
                <CloudSun size={25} />
              </div>
              <p className="mt-7 text-xs font-bold tracking-widest text-[#9dbb9b]">
                {isHindi ? 'चरण 02' : 'STEP 02'}
              </p>
              <h3 className="mt-3 text-xl font-bold">{isHindi ? 'हम मौसम पर नज़र रखेंगे' : 'We watch the weather'}</h3>
              <p className="mt-3 max-w-xs text-sm leading-7 text-[#c0d0c2]">
                {isHindi
  ? 'रात में पाला पड़ने की संभावना के लिए मौसम के पूर्वानुमान की जाँच होगी।'
  : 'Forecasts are checked for potential overnight frost conditions.'}
              </p>
            </div>

            <div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#b9d5ac]">
                <Volume2 size={25} />
              </div>
              <p className="mt-7 text-xs font-bold tracking-widest text-[#9dbb9b]">
                {isHindi ? 'चरण 03' : 'STEP 03'}
              </p>
              <h3 className="mt-3 text-xl font-bold">{isHindi ? 'आवाज़ में चेतावनी पाएँ' : 'Get a voice alert'}</h3>
              <p className="mt-3 max-w-xs text-sm leading-7 text-[#c0d0c2]">
                {isHindi
  ? 'पाले का खतरा बढ़ने पर हिंदी में सलाह प्राप्त करें।'
  : 'Receive a Hindi advisory when elevated frost risk is detected.'}
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CALL TO ACTION SECTION */}
      <section id="about" className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="relative overflow-hidden rounded-[32px] bg-[#eaf0e4] px-8 py-16 text-center sm:px-16">

          <div className="mx-auto max-w-2xl">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#477b4f] shadow-sm">
              <Sprout size={27} />
            </div>

            <p className="mt-7 text-xs font-bold uppercase tracking-[3px] text-[#739778]">
              {isHindi ? 'निश्चिंत होकर खेती करें' : 'GROW WITH CONFIDENCE'}
            </p>

            <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
  {isHindi ? (
    <>आपकी मेहनत की फसल <span className="text-[#709875]">सुरक्षा की हकदार है।</span></>
  ) : (
    <>Your hard work deserves <span className="text-[#709875]">protection.</span></>
  )}
</h2>

            <p className="mt-5 leading-7 text-[#718273]">
             {isHindi
  ? 'सर्दियों के लिए तैयार रहें। अपना खेत पंजीकृत करें और पाले के संभावित खतरे की जानकारी पाएँ।'
  : 'Be prepared for winter. Register your farm and stay informed about potential frost risks.'}
            </p>

            <a
              href="#/register"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#173f2a] px-8 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#28583b]"
            >
              {isHindi ? 'आज ही शुरुआत करें' : 'Get started today'} <ArrowRight size={18} />
            </a>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#e6e8df] bg-[#f2f3eb]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between lg:px-10">

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#173f2a] text-white">
              <Sprout size={22} />
            </div>

            <div>
              <p className="font-bold text-[#173f2a]">Paala Pehra</p>
              <p className="text-xs text-[#899489]">
                {isHindi ? 'किसानों के लिए पाला सुरक्षा' : 'Frost Watch for Farmers'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 text-sm font-medium text-[#607265]">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="hover:text-[#173f2a]"
            >
              {isHindi ? 'होम' : 'Home'}
            </a>
            <a
              href="#features"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="hover:text-[#173f2a]"
            >
              {isHindi ? 'सुविधाएँ' : 'Features'}
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="hover:text-[#173f2a]"
            >
              {isHindi ? 'यह कैसे काम करता है' : 'How it works'}
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="hover:text-[#173f2a]"
            >
              {isHindi ? 'हमारे बारे में' : 'About'}
            </a>
          </div>

          <p className="text-xs text-[#899489]">
           {isHindi
  ? '© 2026 Paala Pehra। किसानों की सुरक्षा और सहायता के लिए।'
  : '© 2026 Paala Pehra. Built with care for farmers.'}
          </p>

        </div>
      </footer>

    </main>
  )
}
