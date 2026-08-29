import { Link } from 'react-router-dom';
import { ArrowRight, Target, FileCheck2, Sparkles, ShieldCheck, Wand2, LayoutTemplate } from 'lucide-react';

export default function Landing() {
  return (
    <div>
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-20">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div className="animate-fadeUp">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide uppercase text-moss-700 bg-moss-100 px-3 py-1.5 rounded-full mb-6">
              <Sparkles size={13} />
              Built for the ATS, written for humans
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-tight text-ink-950 leading-[1.05]">
              Paste your history.<br />
              Paste the job.<br />
              <span className="text-clay-500">Get the resume.</span>
            </h1>
            <p className="mt-6 text-lg text-ink-600 leading-relaxed max-w-lg">
              Keystone rewrites your bullet points to match any job description — sharper verbs,
              real keywords, quantified impact — then hands you a clean, ATS-safe PDF in minutes.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/build"
                className="inline-flex items-center gap-2 bg-ink-950 text-white font-semibold text-sm px-6 py-3.5 rounded-full hover:bg-ink-800 transition-colors shadow-lift"
              >
                Build my resume
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/versions"
                className="inline-flex items-center gap-2 text-ink-700 font-semibold text-sm px-6 py-3.5 rounded-full hover:bg-ink-100 transition-colors border border-ink-200"
              >
                View saved resumes
              </Link>
            </div>
            <p className="mt-5 text-xs text-ink-400">No account needed. Your profile is saved privately on this device.</p>
          </div>

          <div className="relative animate-fadeUp" style={{ animationDelay: '0.1s' }}>
            <div className="absolute -top-6 -left-6 w-full h-full border-2 border-moss-300 rounded-lg -z-10 hidden sm:block" />
            <div className="bg-white rounded-lg shadow-lift border border-ink-200/60 p-7">
              <div className="flex items-center justify-between mb-5">
                <p className="font-display font-semibold text-ink-900">Match score</p>
                <span className="text-2xl font-display font-bold text-moss-600">92%</span>
              </div>
              <div className="h-2 bg-ink-100 rounded-full overflow-hidden mb-6">
                <div className="h-full bg-moss-500 rounded-full" style={{ width: '92%' }} />
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5 text-clay-500"><Wand2 size={15} /></div>
                  <p className="text-sm text-ink-700 leading-snug">
                    <span className="line-through text-ink-400">Ran the launch for a new product</span><br />
                    <span className="font-medium text-ink-900">Led go-to-market strategy for a new analytics product, driving 1,400+ signups in 30 days</span>
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5 text-clay-500"><Wand2 size={15} /></div>
                  <p className="text-sm text-ink-700 leading-snug">
                    <span className="line-through text-ink-400">Worked with sales team</span><br />
                    <span className="font-medium text-ink-900">Partnered with enterprise sales to build sales enablement materials using HubSpot</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-ink-200/70 bg-white/60">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
          <div className="grid sm:grid-cols-3 gap-10">
            <Feature
              icon={<Target size={20} />}
              title="Keyword-matched"
              text="We pull the real keywords out of the job post and weave them into your bullets and skills — the way ATS software actually scans."
            />
            <Feature
              icon={<FileCheck2 size={20} />}
              title="ATS-safe templates"
              text="Three clean layouts with no tables, columns that break parsers, or graphics. Just structure a machine — and a hiring manager — can read."
            />
            <Feature
              icon={<ShieldCheck size={20} />}
              title="You stay in control"
              text="Every AI-tailored line is editable inline before you export. Nothing gets sent anywhere without your say."
            />
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20">
        <div className="flex items-center gap-3 mb-10">
          <LayoutTemplate size={20} className="text-clay-500" />
          <h2 className="font-display text-2xl font-semibold text-ink-950">How it works</h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-8">
          <Step number="01" title="Add your history" text="Fill in your experience, education and skills once — reuse it for every application." />
          <Step number="02" title="Paste the job post" text="Drop in a job description. Keystone extracts what matters and rewrites your bullets to match." />
          <Step number="03" title="Tweak & export" text="Pick a template, edit anything inline, then download a polished, ATS-ready PDF." />
        </div>
      </section>
    </div>
  );
}

function Feature({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div>
      <div className="w-10 h-10 rounded-full bg-clay-100 text-clay-600 flex items-center justify-center mb-4">{icon}</div>
      <h3 className="font-display font-semibold text-lg text-ink-950 mb-2">{title}</h3>
      <p className="text-sm text-ink-600 leading-relaxed">{text}</p>
    </div>
  );
}

function Step({ number, title, text }: { number: string; title: string; text: string }) {
  return (
    <div className="relative pl-1">
      <span className="font-display text-4xl font-bold text-ink-200">{number}</span>
      <h3 className="font-display font-semibold text-lg text-ink-950 mt-2 mb-2">{title}</h3>
      <p className="text-sm text-ink-600 leading-relaxed">{text}</p>
    </div>
  );
}
