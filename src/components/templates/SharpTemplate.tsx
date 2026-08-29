import { Profile } from '../../types';
import { dateRange } from '../../lib/format';

export default function SharpTemplate({ profile }: { profile: Profile }) {
  return (
    <div className="resume-page bg-white text-[#211d19] w-full flex" style={{ minHeight: '11in' }}>
      <div className="w-[34%] bg-ink-900 text-ink-100 p-8 flex flex-col">
        <h1 className="text-2xl font-semibold font-display leading-tight">{profile.fullName || 'Your Name'}</h1>
        <p className="text-sm text-moss-300 mt-1 font-medium">{profile.title}</p>

        <div className="mt-6 space-y-1 text-xs text-ink-300">
          {profile.email && <p className="break-all">{profile.email}</p>}
          {profile.phone && <p>{profile.phone}</p>}
          {profile.location && <p>{profile.location}</p>}
          {profile.website && <p className="break-all">{profile.website}</p>}
        </div>

        {profile.skills.length > 0 && (
          <div className="mt-8">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.15em] text-moss-300 mb-3">Skills</h2>
            <div className="flex flex-wrap gap-1.5">
              {profile.skills.map((s, i) => (
                <span key={i} className="text-[11px] px-2 py-1 bg-ink-800 rounded text-ink-100">{s}</span>
              ))}
            </div>
          </div>
        )}

        {profile.education.length > 0 && (
          <div className="mt-8">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.15em] text-moss-300 mb-3">Education</h2>
            <div className="space-y-3">
              {profile.education.map((edu) => (
                <div key={edu.id}>
                  <p className="text-xs font-semibold text-ink-100">{edu.degree}</p>
                  <p className="text-[11px] text-ink-400">{edu.school}</p>
                  <p className="text-[11px] text-ink-500">{dateRange(edu.startDate, edu.endDate, false)}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="w-[66%] p-8">
        {profile.summary && (
          <section className="mb-6">
            <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-clay-600 mb-2">Profile</h2>
            <p className="text-sm leading-relaxed text-ink-800">{profile.summary}</p>
          </section>
        )}

        {profile.experience.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-clay-600 mb-3">Experience</h2>
            <div className="space-y-4">
              {profile.experience.map((exp) => (
                <div key={exp.id} className="relative pl-4 border-l-2 border-ink-200">
                  <div className="flex justify-between items-baseline flex-wrap gap-1">
                    <p className="text-sm font-semibold text-ink-900">{exp.role}</p>
                    <p className="text-[11px] text-ink-500 font-medium">{dateRange(exp.startDate, exp.endDate, exp.current)}</p>
                  </div>
                  <p className="text-xs text-ink-600 font-medium">{exp.company}{exp.location ? ` · ${exp.location}` : ''}</p>
                  <ul className="list-disc ml-4 mt-1.5 space-y-1">
                    {exp.bullets.filter(Boolean).map((b, i) => (
                      <li key={i} className="text-sm text-ink-800 leading-relaxed">{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
