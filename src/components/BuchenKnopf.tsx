'use client';

import type { ReactNode } from 'react';

// Botón que abre la reserva online (Buchung.tsx escucha el evento «bt-buchen»).
export default function BuchenKnopf({ className = 'btn btn-rose', children = 'Online buchen' }: { className?: string; children?: ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event('bt-buchen'))}>
      {children}
    </button>
  );
}
