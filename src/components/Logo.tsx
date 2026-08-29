import { FileStack } from 'lucide-react';

export default function Logo({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="w-8 h-8 rounded-md bg-ink-900 text-moss-300 flex items-center justify-center shrink-0">
        <FileStack size={17} strokeWidth={2.25} />
      </div>
      <span className="font-display text-lg font-semibold tracking-tight text-ink-900">Keystone</span>
    </div>
  );
}
