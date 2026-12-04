import Reveal from './Reveal.tsx'
import SectionImage from './SectionImage.tsx'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 bg-gradient-to-b from-slate-50 via-white to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column Text */}
          <div className="lg:col-span-7 text-left space-y-6">
            <Reveal
              className="inline-flex items-center space-x-2 bg-brand-mint/20 border border-brand-mint/40 rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold text-slate-800"
              delay={40}
            >
              <span className="w-2 h-2 rounded-full bg-brand-royal animate-pulse"></span>
              <span>Structured Patient Matching • Free for Patients</span>
            </Reveal>
            <Reveal
              as="h1"
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight"
              delay={120}
            >
              Connect With Patients Who Are Looking for the <span className="gradient-text">Care You Provide</span>.
            </Reveal>
            <Reveal
              as="p"
              className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-2xl"
              delay={200}
            >
              MedAlign helps patients discover suitable speciality clinics through a structured matching process. Connect with patients seeking hormone, peptide, beauty, and body contouring consultations at clinics like yours.
            </Reveal>
            <Reveal
              className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4"
              delay={280}
            >
              <a
                href="#register"
                className="bg-brand-royal hover:bg-brand-royal/95 text-white text-center font-bold px-8 py-4 rounded-xl shadow-lg shadow-brand-royal/25 hover:shadow-xl transition-all"
              >
                Become a Founding Clinic
              </a>
              <a
                href="#how-it-works"
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-center font-bold px-8 py-4 rounded-xl transition-all border border-slate-200"
              >
                Explore How It Works
              </a>
            </Reveal>
            <Reveal
              className="pt-6 flex flex-wrap items-center gap-3 sm:gap-5 border-t border-slate-100 text-slate-600 text-xs sm:text-sm font-medium"
              delay={360}
            >
              <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-brand-mint/50 bg-brand-mint/20 px-3 py-1.5 text-left text-[11px] sm:text-xs font-extrabold leading-snug text-brand-royal">
                <i className="fa-solid fa-circle-check shrink-0"></i>
                Founding Clinic Offer: No Flat Monthly Fee • Limited Spots
              </span>
              <div className="flex items-center space-x-2">
                <i className="fa-solid fa-circle-check text-brand-steel"></i>
                <span>Verified Requests</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="fa-solid fa-circle-check text-brand-steel"></i>
                <span>Transparent Terms</span>
              </div>
            </Reveal>
          </div>

          {/* Right Column Graphic Visual */}
          <div className="lg:col-span-5">
            <Reveal
              className="relative mx-auto max-w-md lg:max-w-none pb-12 sm:pb-14"
              direction="scale"
              delay={220}
            >
              {/* Decorative Backdrop Blob */}
              <div className="absolute -top-6 -right-6 w-72 h-72 gradient-bg rounded-full opacity-20 filter blur-3xl pointer-events-none"></div>
              <div className="absolute -bottom-6 -left-6 w-72 h-72 bg-brand-mint rounded-full opacity-30 filter blur-3xl pointer-events-none"></div>

              {/* Clinic Photo Frame */}
              <div className="relative rounded-3xl overflow-hidden border border-slate-100 custom-shadow-lg bg-slate-100">
                <SectionImage
                  src="/professiionals.webp"
                  alt="Clinic professionals in a modern clinical setting."
                  width={3000}
                  height={3000}
                  priority
                  className="aspect-[4/5]"
                  imgClassName="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-brand-royal/70 to-transparent"></div>
                <div className="absolute left-4 bottom-4 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 bg-brand-mint text-slate-900 text-[11px] font-extrabold px-3 py-1.5 rounded-full shadow-md">
                    <i className="fa-solid fa-circle-check text-xs"></i>
                    92% Speciality Alignment
                  </span>
                </div>
              </div>

              {/* Floating Match Card */}
              <div className="absolute left-0 sm:-left-4 lg:-left-10 bottom-4 sm:bottom-6 w-[85%] sm:w-[78%] rounded-2xl bg-white border border-slate-100 shadow-2xl p-4 sm:p-5">
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="text-center">
                    <div className="w-9 h-9 mx-auto rounded-full bg-white border border-slate-200 flex items-center justify-center text-brand-steel text-sm shadow-sm">
                      <i className="fa-solid fa-user"></i>
                    </div>
                    <p className="text-[10px] font-bold mt-1.5 text-slate-700">Patient Need</p>
                  </div>
                  <div className="flex-1 px-2 text-center">
                    <div className="h-0.5 bg-slate-200 relative">
                      <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-brand-mint text-slate-900 text-[9px] font-extrabold px-2 py-0.5 rounded-full border border-slate-200 whitespace-nowrap">
                        Smart Match
                      </div>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="w-9 h-9 mx-auto rounded-full gradient-bg flex items-center justify-center text-white text-sm shadow-md">
                      <i className="fa-solid fa-spa"></i>
                    </div>
                    <p className="text-[10px] font-bold mt-1.5 text-slate-700">Your Clinic</p>
                  </div>
                </div>

                <div className="mt-3 space-y-2">
                  <div className="flex justify-between items-center text-xs font-semibold text-slate-800">
                    <span>Treatment Focus:</span>
                    <span className="text-brand-royal font-bold">Hormones & Peptides</span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-brand-steel h-full w-[92%] rounded-full"></div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Trust Line */}
            <Reveal className="mt-1 max-w-sm" delay={340}>
              <p className="text-xs text-slate-600 font-medium flex items-start gap-2">
                <i className="fa-solid fa-shield-halved text-brand-royal text-sm mt-0.5"></i>
                <span>
                  Structured data verification ensures meaningful consultation enquiries for your
                  clinic team.
                </span>
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-14 lg:mt-20" delay={440}>
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-brand-royal/10">
            <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-brand-royal via-brand-steel to-brand-mint"></div>
            <div className="grid lg:grid-cols-12">
              <div className="relative overflow-hidden bg-slate-900 p-8 text-white sm:p-10 lg:col-span-5 lg:p-12">
                <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-royal/35 blur-3xl"></div>
                <div className="relative">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-brand-mint">
                    <span className="h-2 w-2 rounded-full bg-brand-mint animate-pulse"></span>
                    Limited Founding Clinic spots available
                  </span>
                  <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
                    Become a Founding Clinic
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                    Join MedAlign as one of our first clinics. Limited Founding Clinic spots available.
                  </p>
                  <a
                    href="https://www.getmedalign.com/clinic/founding"
                    className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-mint px-6 py-3.5 text-sm font-extrabold text-slate-900 transition-all hover:bg-opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 sm:w-auto"
                  >
                    Claim Your Founding Spot
                    <i className="fa-solid fa-arrow-right text-xs"></i>
                  </a>
                </div>
              </div>

              <div className="p-8 sm:p-10 lg:col-span-7 lg:p-12">
                <p className="text-base font-extrabold text-slate-900">Founding Clinic benefits</p>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-6">
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-mint/30 text-brand-royal">
                      <i className="fa-solid fa-check text-xs"></i>
                    </span>
                    <span className="text-sm font-bold leading-relaxed text-slate-800">
                      $50 per consultation instead of $90
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-mint/30 text-brand-royal">
                      <i className="fa-solid fa-check text-xs"></i>
                    </span>
                    <span className="text-sm font-bold leading-relaxed text-slate-800">
                      No monthly platform fee
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-mint/30 text-brand-royal">
                      <i className="fa-solid fa-check text-xs"></i>
                    </span>
                    <span className="text-sm font-bold leading-relaxed text-slate-800">
                      Founding pricing locked in
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-mint/30 text-brand-royal">
                      <i className="fa-solid fa-check text-xs"></i>
                    </span>
                    <span className="text-sm font-bold leading-relaxed text-slate-800">
                      Priority access to MedAlign
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
