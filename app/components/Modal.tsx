'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

type ModalProps = {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export default function Modal({ open, onClose, children }: ModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Use a microtask to avoid synchronous setState in effect
    Promise.resolve().then(() => setMounted(true));
  }, []);

  console.log('Modal render - open:', open, 'mounted:', mounted);
  
  if (!open || !mounted) {
    return null;
  }

  console.log('Modal is open, rendering overlay with portal');

  return createPortal(
    <div 
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black bg-opacity-75"
      data-testid="modal-overlay"
    >
      <div 
        className="absolute inset-0" 
        onClick={onClose}
        data-testid="modal-backdrop"
      />
      <div 
        className="relative bg-white rounded-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto z-10 m-4"
        data-testid="modal-container"
      >
        {children}
      </div>
    </div>,
    document.body
  );
}
