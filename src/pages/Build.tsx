import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Profile, ExperienceEntry, EducationEntry, emptyProfile } from '../types';
import { loadProfile, saveProfile } from '../lib/storage';
import { sampleProfile, sampleJobDescription } from '../lib/sampleProfile';
import {
  Plus, Trash2, ArrowRight, UploadCloud, Wand2, Briefcase, GraduationCap,
  User, ListChecks, Target, Loader2,
} from 'lucide-react';

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

export default function Build() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<Profile>(emptyProfile);
  const [jobTitle, setJobTitle] = useState('');
  const [company, setCompany] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [skillsInput, setSkillsInput] = useState('');
  const [parsing, setParsing] = useState(false);
  const [pasteText, setPasteText] = useState('');
  const [showPasteBox, setShowPasteBox] = useState(false);

  useEffect(() => {
    const existing = loadProfile();
    if (existing) {
      setProfile(existing);
      setSkillsInput(existing.skills.join(', '));
    }
  }, []);

  function updateProfile<K extends keyof Profile>(key: K, value: Profile[K]) {
    setProfile((p) => ({ ...p, [key]: value }));
  }

  function addExperience() {
    const entry: ExperienceEntry = {
      id: uid(),
      role: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      bullets: [''],
    };
    updateProfile('experience', [...profile.experience, entry]);
  }

  function updateExperience(id: string, patch: Partial<ExperienceEntry>) {
    updateProfile(
      'experience',
      profile.experience.map((e) => (e.id === id ? { ...e, ...patch } : e))
    );
  }

  function removeExperience(id: string) {
    updateProfile('experience', profile.experience.filter((e) => e.id !== id));
  }

  function updateBullet(expId: string, index: number, value: string) {
    updateProfile(
      'experience',
      profile.experience.map((e) =>
        e.id === expId ? { ...e, bullets: e.bullets.map((b, i) => (i === index ? value : b)) } : e
      )
    );
  }

  function addBullet(expId: string) {
    updateProfile(
      'experience',
      profile.experience.map((e) => (e.id === expId ? { ...e, bullets: [...e.bullets, ''] } : e))
    );
  }

  function removeBullet(expId: string, index: number) {
    updateProfile(
      'experience',
      profile.experience.map((e) =>
        e.id === expId ? { ...e, bullets: e.bullets.filter((_, i) => i !== index) } : e
      )
    );
  }

  function addEducation() {
    const entry: EducationEntry = {
      id: uid(),
      school: '',
      degree: '',
      location: '',
      startDate: '',
      endDate: '',
      details: '',
    };
    updateProfile('education', [...profile.education, entry]);
  }

  function updateEducation(id: string, patch: Partial<EducationEntry>) {
    updateProfile('education', profile.education.map((e) => (e.id === id ? { ...e, ...patch } : e)));
  }

  function removeEducation(id: string) {
    updateProfile('education', profile.education.filter((e) => e.id !== id));
  }

  function loadSample() {
    setProfile(sampleProfile);
    setSkillsInput(sampleProfile.skills.join(', '));
    setJobDescription(sampleJobDescription);
    setJobTitle('Senior Product Marketing Manager');
    setCompany('Northwind Analytics');
  }

  function parseFreeform() {
    if (!pasteText.trim()) return;
    setParsing(true);
    setTimeout(() => {
      const lines = pasteText.split('\n').map((l) => l.trim()).filter(Boolean);
      const nameGuess = lines[0]?.length < 60 ? lines[0] : '';
      const emailMatch = pasteText.match(/[\w.+-]+@[\w-]+\.[\w.-]+/);
      const phoneMatch = pasteText.match(/(\+?\d[\d\s().-]{8,}\d)/);

      const bulletLines = lines.filter((l) => /^[-•*]/.test(l)).map((l) => l.replace(/^[-•*]\s*/, ''));

      const guessedExperience: ExperienceEntry =
        bulletLines.length > 0
          ? {
              id: uid(),
              role: profile.title || 'Your Role',
              company: 'Company Name',
              location: '',
              startDate: '',
              endDate: '',
              current: true,
              bullets: bulletLines,
            }
          : {
              id: uid(),
              role: '',
              company: '',
              location: '',
              startDate: '',
              endDate: '',
              current: false,
              bullets: [''],
            };

      setProfile((p) => ({
        ...p,
        fullName: p.fullName || nameGuess,
        email: p.email || emailMatch?.[0] || '',
        phone: p.phone || phoneMatch?.[0] || '',
        experience: bulletLines.length > 0 ? [...p.experience, guessedExperience] : p.experience,
        summary: p.summary || lines.slice(1, 3).join(' ').slice(0, 300),
      }));
      setParsing(false);
      setShowPasteBox(false);
      setPasteText('');
    }, 900);
  }

  function handleContinue() {
    const finalProfile: Profile = {
      ...profile,
      skills: skillsInput.split(',').map((s) => s.trim()).filter(Boolean),
    };
    saveProfile(finalProfile);
    const params = new URLSearchParams({
      title: jobTitle,
      company,
    });
    sessionStorage.setItem('keystone.jd', jobDescription);
    navigate(`/generate?${params.toString()}`);
  }

  const canContinue = profile.fullName.trim() && profile.experience.length > 0 && jobDescription.trim().length > 40;

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-8 py-12">
      <div className="flex items-start justify-between gap-4 mb-10 flex-wrap">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink-950">Tell us about you</h1>
          <p className="text-ink-600 mt-2 max-w-xl">
            Fill in your background once. We'll reuse it every time you tailor a new resume.
          </p>
        </div>
        <button
          onClick={loadSample}
          className="text-xs font-semibold text-clay-600 border border-clay-300 bg-clay-50 hover:bg-clay-100 px-3.5 py-2 rounded-full transition-colors whitespace-nowrap"
        >
          Try with sample data
        </button>
      </div>

      {/* Freeform paste */}
      <div className="bg-white border border-ink-200 rounded-xl p-5 mb-8 shadow-paper">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-moss-100 text-moss-700 flex items-center justify-center shrink-0">
            <UploadCloud size={17} />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-ink-900 text-sm">Have an existing resume?</p>
            <p className="text-xs text-ink-500 mt-0.5">Paste its text below and we'll pull out what we can — you can clean up the rest.</p>
            {!showPasteBox ? (
              <button
                onClick={() => setShowPasteBox(true)}
                className="mt-3 text-xs font-semibold text-ink-900 underline hover:text-clay-600"
              >
                Paste resume text
              </button>
            ) : (
              <div className="mt-3">
                <textarea
                  value={pasteText}
                  onChange={(e) => setPasteText(e.target.value)}
                  placeholder="Paste the raw text of your resume or LinkedIn profile here..."
                  className="w-full h-32 text-sm border border-ink-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-moss-400/40 focus:border-moss-400"
                />
                <button
                  onClick={parseFreeform}
                  disabled={parsing || !pasteText.trim()}
                  className="mt-2 inline-flex items-center gap-2 text-xs font-semibold bg-ink-900 text-white px-4 py-2 rounded-full disabled:opacity-40"
                >
                  {parsing ? <Loader2 size={13} className="animate-spin" /> : <Wand2 size={13} />}
                  {parsing ? 'Parsing…' : 'Extract details'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Basic info */}
      <SectionCard icon={<User size={16} />} title="Basic information">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Full name" value={profile.fullName} onChange={(v) => updateProfile('fullName', v)} placeholder="Jordan Alvarez" />
          <Field label="Target title / headline" value={profile.title} onChange={(v) => updateProfile('title', v)} placeholder="Product Marketing Manager" />
          <Field label="Email" value={profile.email} onChange={(v) => updateProfile('email', v)} placeholder="you@email.com" />
          <Field label="Phone" value={profile.phone} onChange={(v) => updateProfile('phone', v)} placeholder="(555) 123-4567" />
          <Field label="Location" value={profile.location} onChange={(v) => updateProfile('location', v)} placeholder="San Francisco, CA" />
          <Field label="Website / LinkedIn" value={profile.website} onChange={(v) => updateProfile('website', v)} placeholder="linkedin.com/in/you" />
        </div>
        <div className="mt-4">
          <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Professional summary (optional — we can help write this)</label>
          <textarea
            value={profile.summary}
            onChange={(e) => updateProfile('summary', e.target.value)}
            className="w-full h-20 text-sm border border-ink-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-moss-400/40 focus:border-moss-400"
            placeholder="A couple of sentences about your experience and what you're looking for..."
          />
        </div>
      </SectionCard>

      {/* Skills */}
      <SectionCard icon={<ListChecks size={16} />} title="Skills">
        <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Comma-separated list</label>
        <textarea
          value={skillsInput}
          onChange={(e) => setSkillsInput(e.target.value)}
          className="w-full h-16 text-sm border border-ink-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-moss-400/40 focus:border-moss-400"
          placeholder="Product Marketing, SQL, HubSpot, A/B Testing..."
        />
      </SectionCard>

      {/* Experience */}
      <SectionCard icon={<Briefcase size={16} />} title="Work experience">
        <div className="space-y-6">
          {profile.experience.map((exp, idx) => (
            <div key={exp.id} className="border border-ink-200 rounded-lg p-4 relative bg-ink-50/40">
              <button
                onClick={() => removeExperience(exp.id)}
                className="absolute top-3 right-3 text-ink-400 hover:text-clay-600"
                aria-label="Remove experience"
              >
                <Trash2 size={15} />
              </button>
              <p className="text-xs font-bold text-ink-400 mb-3">POSITION {idx + 1}</p>
              <div className="grid sm:grid-cols-2 gap-3">
                <Field label="Role" value={exp.role} onChange={(v) => updateExperience(exp.id, { role: v })} placeholder="Senior Marketing Manager" />
                <Field label="Company" value={exp.company} onChange={(v) => updateExperience(exp.id, { company: v })} placeholder="Northwind Analytics" />
                <Field label="Location" value={exp.location} onChange={(v) => updateExperience(exp.id, { location: v })} placeholder="San Francisco, CA" />
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Start" type="month" value={exp.startDate} onChange={(v) => updateExperience(exp.id, { startDate: v })} />
                  <Field label="End" type="month" value={exp.endDate} onChange={(v) => updateExperience(exp.id, { endDate: v })} disabled={exp.current} />
                </div>
              </div>
              <label className="flex items-center gap-2 mt-2 text-xs text-ink-600">
                <input type="checkbox" checked={exp.current} onChange={(e) => updateExperience(exp.id, { current: e.target.checked, endDate: e.target.checked ? '' : exp.endDate })} />
                I currently work here
              </label>

              <div className="mt-3">
                <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Bullet points (what you did — we'll sharpen these later)</label>
                <div className="space-y-2">
                  {exp.bullets.map((b, bi) => (
                    <div key={bi} className="flex items-start gap-2">
                      <textarea
                        value={b}
                        onChange={(e) => updateBullet(exp.id, bi, e.target.value)}
                        className="flex-1 text-sm border border-ink-200 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-moss-400/40 focus:border-moss-400 min-h-[44px]"
                        placeholder="Ran the launch for a new product..."
                      />
                      <button onClick={() => removeBullet(exp.id, bi)} className="text-ink-400 hover:text-clay-600 mt-2.5">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
                <button onClick={() => addBullet(exp.id)} className="mt-2 text-xs font-semibold text-moss-700 flex items-center gap-1 hover:text-moss-800">
                  <Plus size={13} /> Add bullet
                </button>
              </div>
            </div>
          ))}
          <button
            onClick={addExperience}
            className="w-full border border-dashed border-ink-300 rounded-lg py-3 text-sm font-semibold text-ink-600 hover:border-moss-400 hover:text-moss-700 transition-colors flex items-center justify-center gap-2"
          >
            <Plus size={15} /> Add work experience
          </button>
        </div>
      </SectionCard>

      {/* Education */}
      <SectionCard icon={<GraduationCap size={16} />} title="Education">
        <div className="space-y-4">
          {profile.education.map((edu, idx) => (
            <div key={edu.id} className="border border-ink-200 rounded-lg p-4 relative bg-ink-50/40">
              <button onClick={() => removeEducation(edu.id)} className="absolute top-3 right-3 text-ink-400 hover:text-clay-600">
                <Trash2 size={15} />
              </button>
              <p className="text-xs font-bold text-ink-400 mb-3">EDUCATION {idx + 1}</p>
              <div className="grid sm:grid-cols-2 gap-3">
                <Field label="School" value={edu.school} onChange={(v) => updateEducation(edu.id, { school: v })} placeholder="University of..." />
                <Field label="Degree" value={edu.degree} onChange={(v) => updateEducation(edu.id, { degree: v })} placeholder="B.A. in..." />
                <Field label="Location" value={edu.location} onChange={(v) => updateEducation(edu.id, { location: v })} />
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Start" type="month" value={edu.startDate} onChange={(v) => updateEducation(edu.id, { startDate: v })} />
                  <Field label="End" type="month" value={edu.endDate} onChange={(v) => updateEducation(edu.id, { endDate: v })} />
                </div>
              </div>
            </div>
          ))}
          <button
            onClick={addEducation}
            className="w-full border border-dashed border-ink-300 rounded-lg py-3 text-sm font-semibold text-ink-600 hover:border-moss-400 hover:text-moss-700 transition-colors flex items-center justify-center gap-2"
          >
            <Plus size={15} /> Add education
          </button>
        </div>
      </SectionCard>

      {/* Job description */}
      <SectionCard icon={<Target size={16} />} title="Target job">
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <Field label="Job title" value={jobTitle} onChange={setJobTitle} placeholder="Senior Product Marketing Manager" />
          <Field label="Company (optional)" value={company} onChange={setCompany} placeholder="Northwind Analytics" />
        </div>
        <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Paste the full job description</label>
        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          className="w-full h-40 text-sm border border-ink-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-moss-400/40 focus:border-moss-400"
          placeholder="Paste the responsibilities and requirements from the job posting..."
        />
        <p className="text-xs text-ink-400 mt-1.5">{jobDescription.trim().length} characters — paste the full posting for the best keyword match.</p>
      </SectionCard>

      <div className="sticky bottom-4 mt-8">
        <div className="bg-white border border-ink-200 rounded-xl shadow-lift p-4 flex items-center justify-between flex-wrap gap-3">
          <p className="text-sm text-ink-600">
            {canContinue ? "Looks good — let's tailor your resume." : 'Add your name, at least one role, and a job description to continue.'}
          </p>
          <button
            onClick={handleContinue}
            disabled={!canContinue}
            className="inline-flex items-center gap-2 bg-clay-500 disabled:bg-ink-300 text-white font-semibold text-sm px-6 py-3 rounded-full hover:bg-clay-600 transition-colors disabled:cursor-not-allowed"
          >
            Generate tailored resume
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

function SectionCard({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white border border-ink-200 rounded-xl p-5 sm:p-6 mb-6 shadow-paper">
      <div className="flex items-center gap-2.5 mb-5">
        <div className="w-8 h-8 rounded-lg bg-ink-900 text-moss-300 flex items-center justify-center">{icon}</div>
        <h2 className="font-display font-semibold text-lg text-ink-950">{title}</h2>
      </div>
      {children}
    </div>
  );
}

function Field({
  label, value, onChange, placeholder, type = 'text', disabled = false,
}: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string; disabled?: boolean;
}) {
  return (
    <div>
      <label className="text-xs font-semibold text-ink-600 mb-1.5 block">{label}</label>
      <input
        type={type}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full text-sm border border-ink-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-moss-400/40 focus:border-moss-400 disabled:bg-ink-100 disabled:text-ink-400"
      />
    </div>
  );
}
