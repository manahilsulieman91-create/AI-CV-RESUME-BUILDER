import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ResumeVersion } from '../types';
import { loadVersions, deleteVersion } from '../lib/storage';
import { FileX2, Trash2, Download, Pencil, FilePlus2, Clock } from 'lucide-react';
import { exportElementToPdf } from '../lib/pdf';
import ResumePreview from '../components/ResumePreview';
import { useRef } from 'react';

export default function Versions() {
  const [versions, setVersions] = useState<ResumeVersion[]>([]);
  const [exportingId, setExportingId] = useState<string | null>(null);
  const hiddenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setVersions(loadVersions());
  }, []);

  function handleDelete(id: string) {
    setVersions(deleteVersion(id));
  }

  async function handleExport(version: ResumeVersion) {
    setExportingId(version.id);
    setTimeout(async () => {
      if (hiddenRef.current) {
        const filename = `${version.profile.fullName.replace(/\s+/g, '_')}_${version.jobTitle.replace(/\s+/g, '_') || 'resume'}.pdf`;
        await exportElementToPdf(hiddenRef.current, filename);
      }
      setExportingId(null);
    }, 100);
  }

  const activeVersion = versions.find((v) => v.id === exportingId);

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12">
      <div className="flex items-start justify-between flex-wrap gap-4 mb-10">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink-950">Your resumes</h1>
          <p className="text-ink-600 mt-2">Every tailored version you've generated, saved locally on this device.</p>
        </div>
        <Link
          to="/build"
          className="inline-flex items-center gap-2 bg-clay-500 text-white font-semibold text-sm px-5 py-3 rounded-full hover:bg-clay-600 transition-colors shadow-paper"
        >
          <FilePlus2 size={16} /> New resume
        </Link>
      </div>

      {versions.length === 0 ? (
        <div className="bg-white border border-dashed border-ink-300 rounded-xl py-20 text-center">
          <div className="w-14 h-14 rounded-full bg-ink-100 text-ink-400 flex items-center justify-center mx-auto mb-5">
            <FileX2 size={22} />
          </div>
          <h2 className="font-display text-xl font-semibold text-ink-900 mb-2">No saved resumes yet</h2>
          <p className="text-ink-500 text-sm max-w-sm mx-auto mb-6">
            Generate a tailored resume and save it to see it show up here for quick reuse and re-export.
          </p>
          <Link to="/build" className="inline-flex items-center gap-2 text-sm font-semibold text-clay-600 underline">
            Build your first resume
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {versions.map((v) => (
            <div key={v.id} className="bg-white border border-ink-200 rounded-xl p-5 shadow-paper flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-ink-400 flex items-center gap-1">
                  <Clock size={11} /> {new Date(v.createdAt).toLocaleDateString()}
                </span>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                  v.matchScore >= 70 ? 'bg-moss-100 text-moss-700' : v.matchScore >= 40 ? 'bg-clay-100 text-clay-700' : 'bg-red-50 text-red-500'
                }`}>
                  {v.matchScore}% match
                </span>
              </div>
              <h3 className="font-display font-semibold text-lg text-ink-950 leading-snug">{v.jobTitle || 'Untitled role'}</h3>
              {v.company && <p className="text-sm text-ink-500">{v.company}</p>}
              <p className="text-xs text-ink-400 mt-2 capitalize">{v.templateId} template</p>

              <div className="mt-auto pt-4 flex items-center gap-2">
                <Link
                  to={`/build`}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-ink-700 border border-ink-200 px-3 py-2 rounded-full hover:bg-ink-100 transition-colors"
                  title="Edit your base profile and generate a new tailored version"
                >
                  <Pencil size={13} /> Edit profile
                </Link>
                <button
                  onClick={() => handleExport(v)}
                  disabled={exportingId === v.id}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-semibold bg-ink-900 text-white px-3 py-2 rounded-full hover:bg-ink-800 transition-colors disabled:opacity-50"
                >
                  <Download size={13} /> {exportingId === v.id ? 'Exporting…' : 'PDF'}
                </button>
                <button
                  onClick={() => handleDelete(v.id)}
                  className="text-ink-400 hover:text-clay-600 p-2"
                  aria-label="Delete"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Hidden render target for export */}
      {activeVersion && (
        <div className="fixed -left-[9999px] top-0" style={{ width: '8.5in' }}>
          <ResumePreview ref={hiddenRef} profile={activeVersion.profile} templateId={activeVersion.templateId} />
        </div>
      )}
    </div>
  );
}
