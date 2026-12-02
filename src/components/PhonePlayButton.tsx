import { useState } from 'react';
import { Smartphone, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

function getPhoneUrl(): string {
  if (typeof window === 'undefined') return '';
  const { protocol, hostname, port, pathname, search } = window.location;
  const isLocal = hostname === 'localhost' || hostname === '127.0.0.1';
  if (isLocal && typeof __LAN_IP__ !== 'undefined' && __LAN_IP__ !== 'localhost') {
    return `${protocol}//${__LAN_IP__}${port ? `:${port}` : ''}${pathname}${search}`;
  }
  return window.location.href;
}

export function PhonePlayButton() {
  const [open, setOpen] = useState(false);
  const url = getPhoneUrl();

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="hidden md:flex fixed bottom-4 right-4 z-50 items-center gap-2 rounded-full bg-slate-900/90 px-3.5 py-2 text-xs font-medium text-slate-200 ring-1 ring-white/15 shadow-lg backdrop-blur hover:bg-slate-800 active:scale-95 transition"
        title="Scan to play on your phone"
      >
        <Smartphone className="h-3.5 w-3.5 text-sky-400" />
        Play on Phone
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-xs rounded-2xl bg-slate-900 p-6 text-center ring-1 ring-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute right-3 top-3 rounded-full p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
            <h2 className="text-base font-semibold text-white">Play on Your iPhone</h2>
            <p className="mt-1 text-xs text-slate-400">
              Point your iPhone camera at this code while on the same Wi-Fi.
            </p>
            <div className="mt-4 inline-flex rounded-xl bg-white p-3">
              <QRCodeSVG value={url} size={180} level="M" />
            </div>
            <p className="mt-3 break-all rounded-lg bg-slate-950/80 px-2.5 py-1.5 font-mono text-[11px] text-sky-300">
              {url}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
