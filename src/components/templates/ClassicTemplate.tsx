import { Profile } from '../../types';
import { dateRange } from '../../lib/format';

export default function ClassicTemplate({ profile }: { profile: Profile }) {
  return (
    <div className="resume-page bg-white text-[#211d19] p-12 w-full" style={{ minHeight: '11in' }}>
      <header className="text-center border-b border-ink-200 pb-5 mb-6">
        <h1 className="text-3xl font-semibold tracking-tight font-display">{profile.fullName || 'Your Name'}</h1>
        <p className="text-sm text-ink-600 mt-1">{profile.title}</p>
        <p className="text-xs text-ink-500 mt-2 flex flex-wrap justify-center gap-x-3 gap-y-1">
          {[profile.email, profile.phone, profile.location, profile.website].filter(Boolean).map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </p>
      </header>

      {profile.summary && (
        <section className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-ink-700 mb-2">Summary</h2>
          <p className="text-sm leading-relaxed text-ink-800">{profile.summary}</p>
        </section>
      )}

      {profile.skills.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-ink-700 mb-2">Skills</h2>
          <p className="text-sm text-ink-800">{profile.skills.join(' · ')}</p>
        </section>
      )}

      {profile.experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-ink-700 mb-3">Experience</h2>
          <div className="space-y-4">
            {profile.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline flex-wrap gap-1">
                  <p className="text-sm font-semibold text-ink-900">{exp.role}{exp.company ? `, ${exp.company}` : ''}</p>
                  <p className="text-xs text-ink-500 font-medium">{dateRange(exp.startDate, exp.endDate, exp.current)}</p>
                </div>
                {exp.location && <p className="text-xs text-ink-500 mb-1">{exp.location}</p>}
                <ul className="list-disc ml-4 mt-1 space-y-1">
                  {exp.bullets.filter(Boolean).map((b, i) => (
                    <li key={i} className="text-sm text-ink-800 leading-relaxed">{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {profile.education.length > 0 && (
        <section>
          <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-ink-700 mb-3">Education</h2>
          <div className="space-y-3">
            {profile.education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-baseline flex-wrap gap-1">
                <div>
                  <p className="text-sm font-semibold text-ink-900">{edu.degree}</p>
                  <p className="text-xs text-ink-600">{edu.school}{edu.location ? `, ${edu.location}` : ''}</p>
                </div>
                <p className="text-xs text-ink-500 font-medium">{dateRange(edu.startDate, edu.endDate, false)}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
