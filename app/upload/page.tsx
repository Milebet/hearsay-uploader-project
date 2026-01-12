'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import WizardContainer from '../components/wizard/WizardContainer';
import ProtectedLayout from '../components/ProtectedLayout';

export default function UploadPage() {
  const [showWizard, setShowWizard] = useState(false);
  const { logout } = useAuth();
  const router = useRouter();

  const handleHeaderButtonClick = () => {
    if (showWizard) {
      setShowWizard(false);
    } else {
      logout();
      router.push('/login');
    }
  };

  return (
    <ProtectedLayout 
      headerTitle={showWizard ? "Case Details" : "Hearsay Extraction Assistant"}
      headerButtonText={showWizard ? "Exit Case" : "Logout"}
      showAsModal={showWizard}
      onHeaderButtonClick={handleHeaderButtonClick}
    >
      {!showWizard ? (
        <div className="upload-actions flex flex-col gap-8">
          <button
            className="purple-button"
            onClick={() => setShowWizard(true)}
          >
            Start extraction
          </button>

          <button
            className="purple-button"
            onClick={() => router.push('/files')}
          >
            List files
          </button>
        </div>
      ) : (
        <WizardContainer onExitCase={() => setShowWizard(false)} />
      )}
    </ProtectedLayout>
  );
}
