import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Profile, ResumeVersion, TemplateId } from '../types';
import { loadProfile, upsertVersion } from '../lib/storage';
import {
  extractKeywords, tailorExperience, tailorSummary, computeMatchScore,
  reorderSkillsByRelevance, suggestExtraSkills,
} from '../lib/tailor';
import ResumePreview from '../components/ResumePreview';
import { exportElementToPdf } from '../lib/pdf';
import {
  Loader2, Sparkles, CheckCircle2, XCircle, Download, Save, RefreshCcw,
  Plus, Trash2, ChevronDown, FileText, LayoutTemplate,
} from 'lucide-react';

const TEMPLATES: { id: TemplateId; label: string; blurb: string }[] = [
  { id: 'classic', label: 'Classic', blurb: 'Centered header, single column — the safest ATS bet.' },
  { id: 'sharp', label: 'Sharp', blurb: 'Dark sidebar with skills & education, content on the right.' },
  { id: 'compact', label: 'Compact', blurb: 'Two-column body for fitting more onto one page.' },
];

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

export default function Generate() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const jobTitle = params.get('title') || '';
  const company = params.get('company') || '';

  const [baseProfile, setBaseProfile] = useState<Profile | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(true);
  const [tailoredProfile, setTailoredProfile] = useState<Profile | null>(null);
  const [templateId, setTemplateId] = useState<TemplateId>('classic');
  const [matched, setMatched] = useState<string[]>([]);
  const [missing, setMissing] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [saved, setSaved] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [versionId] = useState(() => uid());
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const p = loadProfile();
    const jd = sessionStorage.getItem('keystone.jd') || '';
    if (!p || !jd) {
      navigate('/build');
      return;
    }
    setBaseProfile(p);
    setJobDescription(jd);
  }, [navigate]);

  useEffect(() => {
    if (!baseProfile || !jobDescription) return;
    setLoading(true);
    const timer = setTimeout(() => {
      const keywords = extractKeywords(jobDescription);
      const tailoredExp = tailorExperience(baseProfile.experience, keywords);
      const newSummary = tailorSummary(baseProfile, keywords, jobTitle);
      const reorderedSkills = reorderSkillsByRelevance(baseProfile.skills, keywords);
      const extras = suggestExtraSkills(reorderedSkills, keywords);
      const finalSkills = [...reorderedSkills, ...extras];

      const next: Profile = {
        ...baseProfile,
        summary: newSummary,
        experience: tailoredExp,
        skills: finalSkills,
      };

      const { score: matchScore, matched: m, missing: mi } = computeMatchScore(next, keywords);

      setTailoredProfile(next);
      setMatched(m);
      setMissing(mi);
      setScore(matchScore);
      setLoading(false);
    }, 1400);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [baseProfile, jobDescription]);

  const keywordList = useMemo(() => (jobDescription ? extractKeywords(jobDescription) : []), [jobDescription]);

  function updateSummary(value: string) {
    if (!tailoredProfile) return;
    setTailoredProfile({ ...tailoredProfile, summary: value });
  }

  function updateSkill(index: number, value: string) {
    if (!tailoredProfile) return;
    const skills = [...tailoredProfile.skills];
    skills[index] = value;
    setTailoredProfile({ ...tailoredProfile, skills });
  }

  function removeSkill(index: number) {
    if (!tailoredProfile) return;
    setTailoredProfile({ ...tailoredProfile, skills: tailoredProfile.skills.filter((_, i) => i !== index) });
  }

  function addSkill() {
    if (!tailoredProfile) return;
    setTailoredProfile({ ...tailoredProfile, skills: [...tailoredProfile.skills, ''] });
  }

  function updateBullet(expId: string, bulletIdx: number, value: string) {
    if (!tailoredProfile) return;
    setTailoredProfile({
      ...tailoredProfile,
      experience: tailoredProfile.experience.map((e) =>
        e.id === expId ? { ...e, bullets: e.bullets.map((b, i) => (i === bulletIdx ? value : b)) } : e
      ),
    });
  }

  function removeBullet(expId: string, bulletIdx: number) {
    if (!tailoredProfile) return;
    setTailoredProfile({
      ...tailoredProfile,
      experience: tailoredProfile.experience.map((e) =>
        e.id === expId ? { ...e, bullets: e.bullets.filter((_, i) => i !== bulletIdx) } : e
      ),
    });
  }

  function addBullet(expId: string) {
    if (!tailoredProfile) return;
    setTailoredProfile({
      ...tailoredProfile,
      experience: tailoredProfile.experience.map((e) => (e.id === expId ? { ...e, bullets: [...e.bullets, ''] } : e)),
    });
  }

  function regenerate() {
    setBaseProfile((p) => (p ? { ...p } : p));
    setLoading(true);
    setTimeout(() => {
      if (!baseProfile) return;
      const keywords = extractKeywords(jobDescription);
      const tailoredExp = tailorExperience(baseProfile.experience, keywords);
      setTailoredProfile((prev) => (prev ? { ...prev, experience: tailoredExp } : prev));
      setLoading(false);
    }, 1000);
  }

  function handleSave() {
    if (!tailoredProfile) return;
    const version: ResumeVersion = {
      id: versionId,
      name: `${jobTitle || 'Untitled role'}${company ? ` @ ${company}` : ''}`,
      createdAt: Date.now(),
      jobTitle,
      company,
      jobDescription,
      templateId,
      matchScore: score,
      matchedKeywords: matched,
      missingKeywords: missing,
      profile: tailoredProfile,
      summary: tailoredProfile.summary,
    };
    upsertVersion(version);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  async function handleExport() {
    if (!previewRef.current) return;
    setExporting(true);
    try {
      const filename = `${(tailoredProfile?.fullName || 'resume').replace(/\s+/g, '_')}_${(jobTitle || 'resume').replace(/\s+/g, '_')}.pdf`;
      await exportElementToPdf(previewRef.current, filename);
      if (!saved) handleSave();
    } finally {
      setExporting(false);
    }
  }

  if (loading || !tailoredProfile) {
    return (
      <div className="max-w-2xl mx-auto px-5 py-28 text-center">
        <div className="w-16 h-16 rounded-full bg-ink-900 text-moss-300 flex items-center justify-center mx-auto mb-6 animate-pulse">
          <Sparkles size={26} />
        </div>
        <h1 className="font-display text-2xl font-semibold text-ink-950 mb-3">Tailoring your resume…</h1>
        <p className="text-ink-600 text-sm mb-8">
          Reading the job description, matching keywords, and rewriting your bullet points with stronger verbs and quantified impact.
        </p>
        <div className="flex items-center justify-center gap-2 text-ink-500">
          <Loader2 size={16} className="animate-spin" />
          <span className="text-sm">This usually takes a few seconds</span>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
      <div className="flex items-start justify-between flex-wrap gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink-950">
            {jobTitle || 'Your tailored resume'}{company && <span className="text-ink-400"> · {company}</span>}
          </h1>
          <p className="text-ink-600 mt-1.5 text-sm">Edit anything inline, pick a template, then export or save.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={regenerate}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-700 border border-ink-200 px-4 py-2.5 rounded-full hover:bg-ink-100 transition-colors"
          >
            <RefreshCcw size={14} /> Regenerate
          </button>
          <button
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-700 border border-ink-200 px-4 py-2.5 rounded-full hover:bg-ink-100 transition-colors"
          >
            {saved ? <CheckCircle2 size={14} className="text-moss-600" /> : <Save size={14} />}
            {saved ? 'Saved' : 'Save version'}
          </button>
          <button
            onClick={handleExport}
            disabled={exporting}
            className="inline-flex items-center gap-1.5 text-sm font-semibold bg-clay-500 text-white px-5 py-2.5 rounded-full hover:bg-clay-600 transition-colors disabled:opacity-60"
          >
            {exporting ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
            {exporting ? 'Exporting…' : 'Export PDF'}
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-[380px_1fr] gap-8">
        {/* Left: match score + keywords + editor controls */}
        <div className="space-y-6 order-2 lg:order-1">
          <div className="bg-white border border-ink-200 rounded-xl p-5 shadow-paper">
            <div className="flex items-center justify-between mb-3">
              <p className="font-display font-semibold text-ink-950">Match score</p>
              <span className={`text-2xl font-display font-bold ${score >= 70 ? 'text-moss-600' : score >= 40 ? 'text-clay-500' : 'text-red-500'}`}>
                {score}%
              </span>
            </div>
            <div className="h-2 bg-ink-100 rounded-full overflow-hidden mb-4">
              <div
                className={`h-full rounded-full transition-all ${score >= 70 ? 'bg-moss-500' : score >= 40 ? 'bg-clay-500' : 'bg-red-400'}`}
                style={{ width: `${score}%` }}
              />
            </div>
            <p className="text-xs text-ink-500 mb-4">Based on top keywords found in the job description vs. your resume content.</p>

            <div className="space-y-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-ink-500 mb-2 flex items-center gap-1.5">
                  <CheckCircle2 size={13} className="text-moss-600" /> Matched ({matched.length})
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {matched.slice(0, 12).map((k, i) => (
                    <span key={i} className="text-[11px] px-2 py-1 bg-moss-100 text-moss-800 rounded-full font-medium">{k}</span>
                  ))}
                  {matched.length === 0 && <p className="text-xs text-ink-400">Nothing matched yet.</p>}
                </div>
              </div>
              {missing.length > 0 && (
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-ink-500 mb-2 flex items-center gap-1.5">
                    <XCircle size={13} className="text-red-400" /> Still missing ({missing.length})
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {missing.slice(0, 10).map((k, i) => (
                      <span key={i} className="text-[11px] px-2 py-1 bg-red-50 text-red-600 rounded-full font-medium border border-red-100">{k}</span>
                    ))}
                  </div>
                  <p className="text-xs text-ink-400 mt-2">Consider weaving these into a bullet if they genuinely apply to you.</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white border border-ink-200 rounded-xl p-5 shadow-paper">
            <p className="font-display font-semibold text-ink-950 mb-3 flex items-center gap-2">
              <LayoutTemplate size={16} className="text-clay-500" /> Template
            </p>
            <div className="space-y-2">
              {TEMPLATES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTemplateId(t.id)}
                  className={`w-full text-left p-3 rounded-lg border transition-colors ${
                    templateId === t.id ? 'border-clay-400 bg-clay-50' : 'border-ink-200 hover:bg-ink-50'
                  }`}
                >
                  <p className="text-sm font-semibold text-ink-900">{t.label}</p>
                  <p className="text-xs text-ink-500 mt-0.5">{t.blurb}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border border-ink-200 rounded-xl p-5 shadow-paper">
            <p className="font-display font-semibold text-ink-950 mb-3 flex items-center gap-2">
              <FileText size={16} className="text-clay-500" /> Summary
            </p>
            <textarea
              value={tailoredProfile.summary}
              onChange={(e) => updateSummary(e.target.value)}
              className="w-full h-28 text-sm border border-ink-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-moss-400/40 focus:border-moss-400"
            />
          </div>

          <div className="bg-white border border-ink-200 rounded-xl p-5 shadow-paper">
            <p className="font-display font-semibold text-ink-950 mb-3">Skills</p>
            <div className="space-y-2">
              {tailoredProfile.skills.map((s, i) => (
                <div key={i} className="flex items-center gap-2">
                  <input
                    value={s}
                    onChange={(e) => updateSkill(i, e.target.value)}
                    className="flex-1 text-sm border border-ink-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-moss-400/40 focus:border-moss-400"
                  />
                  <button onClick={() => removeSkill(i)} className="text-ink-400 hover:text-clay-600">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
            <button onClick={addSkill} className="mt-2 text-xs font-semibold text-moss-700 flex items-center gap-1 hover:text-moss-800">
              <Plus size={13} /> Add skill
            </button>
          </div>

          <details className="bg-white border border-ink-200 rounded-xl p-5 shadow-paper group">
            <summary className="font-display font-semibold text-ink-950 cursor-pointer flex items-center justify-between">
              Extracted keywords
              <ChevronDown size={16} className="text-ink-400 group-open:rotate-180 transition-transform" />
            </summary>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {keywordList.slice(0, 24).map((k, i) => (
                <span key={i} className="text-[11px] px-2 py-1 bg-ink-100 text-ink-700 rounded-full">{k}</span>
              ))}
            </div>
          </details>
        </div>

        {/* Right: live preview with inline bullet editing */}
        <div className="order-1 lg:order-2">
          <div className="bg-white border border-ink-200 rounded-xl p-5 shadow-paper mb-6">
            <p className="font-display font-semibold text-ink-950 mb-4">Edit experience bullets</p>
            <div className="space-y-5">
              {tailoredProfile.experience.map((exp) => (
                <div key={exp.id}>
                  <p className="text-sm font-semibold text-ink-900">{exp.role} <span className="text-ink-400">· {exp.company}</span></p>
                  <div className="mt-2 space-y-2">
                    {exp.bullets.map((b, bi) => (
                      <div key={bi} className="flex items-start gap-2">
                        <textarea
                          value={b}
                          onChange={(e) => updateBullet(exp.id, bi, e.target.value)}
                          className="flex-1 text-sm border border-ink-200 rounded-lg p-2.5 min-h-[52px] focus:outline-none focus:ring-2 focus:ring-moss-400/40 focus:border-moss-400"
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
              ))}
            </div>
          </div>

          <div className="overflow-x-auto pb-6">
            <div className="mx-auto" style={{ width: '8.5in', maxWidth: '100%' }} id="resume-print-root">
              <ResumePreview ref={previewRef} profile={tailoredProfile} templateId={templateId} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
