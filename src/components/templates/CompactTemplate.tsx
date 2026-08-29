import { Profile } from '../../types';
import { dateRange } from '../../lib/format';

export default function CompactTemplate({ profile }: { profile: Profile }) {
  return (
    <div className="resume-page bg-white text-[#211d19] p-10 w-full text-[13px]" style={{ minHeight: '11in' }}>
      <header className="flex justify-between items-start border-b-2 border-ink-900 pb-3 mb-4">
        <div>
          <h1 className="text-2xl font-bold font-display tracking-tight">{profile.fullName || 'Your Name'}</h1>
          <p className="text-sm text-ink-600">{profile.title}</p>
        </div>
        <div className="text-right text-[11px] text-ink-500 leading-relaxed">
          {profile.email && <p>{profile.email}</p>}
          {profile.phone && <p>{profile.phone}</p>}
          {profile.location && <p>{profile.location}</p>}
          {profile.website && <p>{profile.website}</p>}
        </div>
      </header>

      {profile.summary && (
        <p className="text-[13px] leading-relaxed text-ink-800 mb-4">{profile.summary}</p>
      )}

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2">
          {profile.experience.length > 0 && (
            <section>
              <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-900 mb-2 border-b border-ink-200 pb-1">Experience</h2>
              <div className="space-y-3 mt-2">
                {profile.experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-baseline flex-wrap">
                      <p className="text-[13px] font-semibold text-ink-900">{exp.role} — {exp.company}</p>
                      <p className="text-[11px] text-ink-500">{dateRange(exp.startDate, exp.endDate, exp.current)}</p>
                    </div>
                    <ul className="list-disc ml-4 mt-1 space-y-0.5">
                      {exp.bullets.filter(Boolean).map((b, i) => (
                        <li key={i} className="text-[12.5px] text-ink-800 leading-snug">{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div>
          {profile.skills.length > 0 && (
            <section className="mb-4">
              <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-900 mb-2 border-b border-ink-200 pb-1">Skills</h2>
              <ul className="mt-2 space-y-0.5">
                {profile.skills.map((s, i) => (
                  <li key={i} className="text-[12px] text-ink-800">{s}</li>
                ))}
              </ul>
            </section>
          )}

          {profile.education.length > 0 && (
            <section>
              <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-900 mb-2 border-b border-ink-200 pb-1">Education</h2>
              <div className="mt-2 space-y-2">
                {profile.education.map((edu) => (
                  <div key={edu.id}>
                    <p className="text-[12.5px] font-semibold text-ink-900">{edu.degree}</p>
                    <p className="text-[11.5px] text-ink-600">{edu.school}</p>
                    <p className="text-[11px] text-ink-500">{dateRange(edu.startDate, edu.endDate, false)}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
