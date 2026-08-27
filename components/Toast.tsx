import { X } from 'lucide-react';

export default function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 rounded-3xl bg-slate-900 px-5 py-4 text-sm text-white shadow-2xl">
      <div className="flex items-center gap-4">
        <p>{message}</p>
        <button type="button" onClick={onClose} className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-white/10 text-white transition hover:bg-white/20">
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
