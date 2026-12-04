import Reveal from './Reveal.tsx'

const foundingBenefits = [
  {
    icon: 'fa-tag',
    title: '$50 per consultation',
    description: 'Founding Clinics pay $50 instead of the standard $90 per consultation.',
  },
  {
    icon: 'fa-calendar-xmark',
    title: 'No monthly platform fee',
    description: 'There is no recurring platform charge for your clinic to remain active on MedAlign.',
  },
  {
    icon: 'fa-lock',
    title: 'Founding pricing locked in',
    description: 'Your agreed Founding Clinic pricing stays locked in as the network grows.',
  },
  {
    icon: 'fa-bolt',
    title: 'Priority access to MedAlign',
    description: 'Get early access to the MedAlign clinic network and patient matching flow.',
  },
]

const foundingSteps = [
  {
    number: '01',
    title: 'Claim your founding spot',
    description: 'Submit your clinic details to secure the Founding Clinic offer.',
  },
  {
    number: '02',
    title: 'Complete verification',
    description: 'Our team confirms your clinic and practitioner credentials.',
  },
  {
    number: '03',
    title: 'Join the matching flow',
    description: 'Your clinic becomes eligible for relevant patient consultation requests.',
  },
]

export default function FoundingOffer() {
  return (
    <section id="founding-offer" className="relative isolate overflow-hidden bg-slate-950 text-white">
      <div className="founding-grid pointer-events-none absolute inset-0 opacity-45"></div>
      <div className="founding-orb-a pointer-events-none absolute -left-28 top-20 h-80 w-80 rounded-full bg-brand-royal/40 blur-3xl"></div>
      <div className="founding-orb-b pointer-events-none absolute -right-24 bottom-16 h-96 w-96 rounded-full bg-brand-steel/25 blur-3xl"></div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-mint/70 to-transparent"></div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <Reveal
              as="span"
              className="inline-flex items-center gap-2 rounded-full border border-brand-mint/30 bg-brand-mint/10 px-3 py-1.5 text-xs font-bold text-brand-mint"
              delay={0}
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-brand-mint motion-reduce:animate-none"></span>
              Founding Clinic allocation
            </Reveal>
            <Reveal
              as="h2"
              className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl"
              delay={80}
            >
              Become a Founding Clinic
            </Reveal>
            <Reveal
              as="p"
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
              delay={140}
            >
              Join MedAlign as one of our first clinics. Limited Founding Clinic spots available.
            </Reveal>
            <Reveal className="mt-8 flex flex-col gap-3 sm:flex-row" delay={200}>
              <a
                href="https://www.getmedalign.com/clinic/founding"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-brand-mint px-6 py-3.5 text-sm font-extrabold text-slate-900 shadow-xl shadow-brand-mint/10 transition-all hover:-translate-y-0.5 hover:bg-opacity-90 hover:shadow-2xl hover:shadow-brand-mint/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 motion-reduce:transform-none motion-reduce:transition-none"
              >
                Claim Your Founding Spot
                <i className="fa-solid fa-arrow-right text-xs transition-transform group-hover:translate-x-1 motion-reduce:transition-none"></i>
              </a>
              <a
                href="#register"
                className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition-all hover:border-white/30 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                Talk to our team
              </a>
            </Reveal>
            <Reveal
              className="mt-8 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm"
              delay={260}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-royal/30 text-brand-mint">
                <i className="fa-solid fa-shield-halved"></i>
              </span>
              <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                Founding terms are available during the limited Founding Clinic allocation. Claim a
                spot before the allocation closes.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:pl-4">
            <Reveal
              className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/25 backdrop-blur-xl transition-[border-color,background-color,box-shadow] duration-500 hover:border-brand-mint/30 hover:bg-white/[0.08] sm:p-8"
              direction="right"
              delay={140}
            >
              <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-brand-royal/35 blur-3xl transition-transform duration-700 group-hover:scale-125"></div>
              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Founding consultation price
                    </p>
                    <div className="mt-4 flex items-end gap-3">
                      <span className="text-6xl font-extrabold leading-none tracking-tight text-brand-mint sm:text-7xl">
                        $50
                      </span>
                      <span className="pb-1 text-sm font-semibold text-slate-300">
                        per qualified consultation
                      </span>
                    </div>
                  </div>
                  <span className="rounded-full border border-brand-mint/30 bg-brand-mint/10 px-3 py-1.5 text-[11px] font-extrabold text-brand-mint">
                    Founding price
                  </span>
                </div>

                <div className="mt-7 flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
                  <span className="text-xs font-semibold text-slate-400">Standard consultation price</span>
                  <span className="text-lg font-extrabold text-slate-500 line-through">$90</span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-400">
                  Save $40 on every qualified consultation while your Founding Clinic pricing remains
                  locked in.
                </p>
              </div>
            </Reveal>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {foundingBenefits.map((benefit, index) => (
                <Reveal
                  key={benefit.title}
                  className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-[border-color,background-color] duration-300 hover:border-brand-mint/30 hover:bg-white/[0.07] motion-reduce:transition-none"
                  delay={200 + index * 70}
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-royal/25 text-brand-mint transition-transform duration-300 group-hover:scale-110 group-hover:bg-brand-royal/40">
                    <i className={`fa-solid ${benefit.icon}`}></i>
                  </span>
                  <h3 className="mt-4 text-sm font-extrabold text-white">{benefit.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{benefit.description}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <Reveal className="mt-16 border-t border-white/10 pt-10 lg:mt-20" delay={420}>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <p className="text-xl font-extrabold">How the Founding Clinic offer works</p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
                A simple path from early access to a verified, ready-to-match clinic profile.
              </p>
            </div>
            <ol className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
              {foundingSteps.map((step, index) => (
                <Reveal
                  as="li"
                  key={step.number}
                  className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors duration-300 hover:border-brand-mint/25 hover:bg-white/[0.06]"
                  delay={460 + index * 70}
                >
                  <span className="text-xs font-extrabold text-brand-mint">{step.number}</span>
                  <h3 className="mt-3 text-sm font-extrabold text-white">{step.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{step.description}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
