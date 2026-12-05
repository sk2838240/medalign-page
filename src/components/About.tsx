import Reveal from './Reveal.tsx'
import SectionImage from './SectionImage.tsx'
import aboutSectionImage from '../assets/images/2nd section.jpeg'

export default function About() {
  return (
    <section id="about" className="py-20 bg-brand-lightBg border-y border-slate-200/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Text Column */}
          <div className="lg:col-span-6 space-y-6">
            <Reveal
              as="span"
              className="block text-brand-royal font-extrabold text-sm uppercase tracking-wider"
              delay={0}
            >
              About MedAlign
            </Reveal>
            <Reveal
              as="h2"
              className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
              delay={80}
            >
              Making Speciality Clinic Discovery More Meaningful.
            </Reveal>
            <Reveal as="p" className="text-slate-600 leading-relaxed" delay={160}>
              MedAlign is a patient-to-clinic matching platform that simplifies speciality clinic discovery by evaluating patient requirements and connecting them with suitable med spas and cosmetic clinics offering hormones, peptides, beauty treatments, and body contouring.
            </Reveal>

            {/* 3 Values */}
            <div className="space-y-4 pt-2">
              <Reveal
                className="flex items-start space-x-4 p-4 rounded-xl bg-white shadow-sm border border-slate-100"
                delay={240}
              >
                <div className="w-10 h-10 rounded-lg bg-brand-royal/10 text-brand-royal flex items-center justify-center shrink-0 font-bold">
                  <i className="fa-solid fa-bullseye"></i>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Patient Focused Discovery</h3>
                  <p className="text-sm text-slate-600 mt-1">Patients express specific care requirements, enabling accurate routing to practices equipped to help them.</p>
                </div>
              </Reveal>

              <Reveal
                className="flex items-start space-x-4 p-4 rounded-xl bg-white shadow-sm border border-slate-100"
                delay={320}
              >
                <div className="w-10 h-10 rounded-lg bg-brand-steel/10 text-brand-steel flex items-center justify-center shrink-0 font-bold">
                  <i className="fa-solid fa-diagram-project"></i>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Relevant Clinic Matching</h3>
                  <p className="text-sm text-slate-600 mt-1">Our system evaluates clinic specialities, geographic preferences, and treatment scope to ensure mutual suitability.</p>
                </div>
              </Reveal>

              <Reveal
                className="flex items-start space-x-4 p-4 rounded-xl bg-white shadow-sm border border-slate-100"
                delay={400}
              >
                <div className="w-10 h-10 rounded-lg bg-brand-mint/30 text-slate-900 flex items-center justify-center shrink-0 font-bold">
                  <i className="fa-solid fa-handshake"></i>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Meaningful Consultation Opportunities</h3>
                  <p className="text-sm text-slate-600 mt-1">Clinics receive actionable consultation interest from patients whose clinical needs match their core strengths.</p>
                </div>
              </Reveal>

              <Reveal
                className="flex items-start space-x-4 p-4 rounded-xl bg-white shadow-sm border border-slate-100"
                delay={480}
              >
                <div className="w-10 h-10 rounded-lg bg-brand-royal/10 text-brand-royal flex items-center justify-center shrink-0 font-bold">
                  <i className="fa-solid fa-badge-check"></i>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Verified Clinic Network</h3>
                  <p className="text-sm text-slate-600 mt-1">Clinic and practitioner credentials are reviewed before a profile is activated, helping patients make more confident enquiries.</p>
                </div>
              </Reveal>
            </div>

            <Reveal
              className="rounded-2xl border border-brand-royal/15 bg-white p-5 shadow-sm"
              delay={560}
            >
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-royal/10 text-brand-royal">
                  <i className="fa-solid fa-route"></i>
                </span>
                <div>
                  <h3 className="font-extrabold text-slate-900">From patient goal to clinic fit</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    A structured path keeps patient intent, clinic scope and consultation relevance connected.
                  </p>
                </div>
              </div>
              <ol className="mt-4 grid gap-3 sm:grid-cols-3">
                <li className="rounded-xl bg-slate-50 p-3">
                  <span className="text-[10px] font-extrabold text-brand-royal">01</span>
                  <p className="mt-1.5 text-xs font-extrabold text-slate-900">Patient priorities</p>
                </li>
                <li className="rounded-xl bg-slate-50 p-3">
                  <span className="text-[10px] font-extrabold text-brand-royal">02</span>
                  <p className="mt-1.5 text-xs font-extrabold text-slate-900">Focused matching</p>
                </li>
                <li className="rounded-xl bg-slate-50 p-3">
                  <span className="text-[10px] font-extrabold text-brand-royal">03</span>
                  <p className="mt-1.5 text-xs font-extrabold text-slate-900">Qualified enquiry</p>
                </li>
              </ol>
            </Reveal>
          </div>

          {/* Graphic Column */}
          <div className="lg:col-span-6 space-y-6">
            <Reveal
              className="relative rounded-3xl overflow-hidden border border-slate-100 custom-shadow"
              direction="right"
              delay={80}
            >
              <SectionImage
                src={aboutSectionImage}
                alt="Clinic professionals collaborating on patient care."
                width={658}
                height={466}
                className="aspect-[658/466]"
                imgClassName="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-royal/60 via-transparent to-transparent"></div>
              <div className="absolute left-5 bottom-5 right-5">
                <span className="inline-block bg-brand-mint text-slate-900 text-[11px] font-extrabold px-3 py-1 rounded-full">
                  Structured Matching Engine
                </span>
              </div>
            </Reveal>

            <Reveal
              className="relative bg-white p-8 rounded-3xl custom-shadow border border-slate-100"
              direction="right"
              delay={160}
            >
              <div className="space-y-6">
                <div className="flex items-center space-x-4 pb-4 border-b border-slate-100">
                  <div className="w-12 h-12 rounded-2xl bg-brand-royal flex items-center justify-center text-white text-xl">
                    <i className="fa-solid fa-network-wired"></i>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900">The MedAlign Platform Engine</h4>
                    <p className="text-xs text-slate-500">Bridging patients with speciality clinics</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <p className="text-xs text-slate-500 font-semibold">Discovery Logic</p>
                    <p className="text-sm font-bold text-slate-800 mt-1">Structured Intake Assessment</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <p className="text-xs text-slate-500 font-semibold">Filtering Criteria</p>
                    <p className="text-sm font-bold text-slate-800 mt-1">Speciality & Capabilities</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <p className="text-xs text-slate-500 font-semibold">Clinic Network</p>
                    <p className="text-sm font-bold text-slate-800 mt-1">Qualified Consultations</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <p className="text-xs text-slate-500 font-semibold">Patient Cost</p>
                    <p className="text-sm font-bold text-slate-800 mt-1">100% Free Platform</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl gradient-bg text-white space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold opacity-90">
                    <span>Goal Alignment</span>
                    <span>High Quality Discovery</span>
                  </div>
                  <p className="text-sm font-medium">
                    "Connecting patients directly with speciality clinics equipped to address their specific goals."
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
