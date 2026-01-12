import { ReactNode } from 'react';
import Image from 'next/image';

const COMPLETION_CONFIG = {
  TITLE: 'Files Uploaded Successfully',
  DESCRIPTION: 'Files are being processed for review online.',
  SUCCESS_MESSAGE: "You're all set!",
  SUBTITLE: 'Share more files or head back to the dashboard',
  DOCUMENT_ICON: '/images/document-icon.png',
  SEARCH_ICON: '/images/search.png',
  ARROW_ICON: '/images/arrow-right.svg'
} as const;

const CompletionIcon = (): JSX.Element => (
  <Image
    src={COMPLETION_CONFIG.DOCUMENT_ICON}
    alt="Document"
    width={64}
    height={64}
    className="completion-icon"
  />
);

const CompletionMessage = (): JSX.Element => (
  <div>
    <div className="completion-title">
      {COMPLETION_CONFIG.SUCCESS_MESSAGE}
    </div>
    <div className="completion-subtitle">
      {COMPLETION_CONFIG.SUBTITLE}
    </div>
  </div>
);

interface ButtonProps {
  onClick: () => void;
  children: ReactNode;
}

const ActionButton = ({
  onClick,
  children
}: ButtonProps): JSX.Element => (
  <button className="action-button" onClick={onClick}>
    {children}
  </button>
);

const SecondaryButton = ({
  onClick,
  children
}: ButtonProps): JSX.Element => (
  <button className="non-border-button" onClick={onClick}>
    {children}
  </button>
);

interface StepCompletedProps {
  onRestart: () => void;
  onBack: () => void;
}

function StepCompleted({
  onRestart,
  onBack
}: StepCompletedProps): JSX.Element {
  return (
    <div className="step-container">
      <span className="label green-dark">Uploading completed</span>

      <div>
        <div className="title-step">{COMPLETION_CONFIG.TITLE}</div>
        <span className="description-step">
          {COMPLETION_CONFIG.DESCRIPTION}
        </span>
      </div>

      <div className="completion-section">
        <CompletionIcon />
        <CompletionMessage />
      </div>

      <div className="actions">
        <ActionButton onClick={onRestart}>
          <Image
            src={COMPLETION_CONFIG.SEARCH_ICON}
            alt="Search"
            width={20}
            height={20}
            className="button-icon"
          />
          Share more files
          <Image
            src={COMPLETION_CONFIG.ARROW_ICON}
            alt="Arrow Right"
            width={20}
            height={20}
            className="button-icon"
          />
        </ActionButton>

        <SecondaryButton onClick={onBack}>
          Go to dashboard
        </SecondaryButton>
      </div>
    </div>
  );
}

export default StepCompleted;
