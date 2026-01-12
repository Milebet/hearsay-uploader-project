'use client';

import { useState } from 'react';
import Modal from './components/Modal';
import WizardContainer from './components/wizard/WizardContainer';

export default function HomePage() {
  const [open, setOpen] = useState(false);

  return (
    <main className="flex min-h-screen items-center justify-center">
      <button
        onClick={() => setOpen(true)}
        className="rounded-lg bg-purple-600 px-6 py-3 text-white font-semibold"
      >
        Upload files
      </button>

      <Modal open={open} onClose={() => setOpen(false)}>
        <WizardContainer onExitCase={() => setOpen(false)} />
      </Modal>
    </main>
  );
}
