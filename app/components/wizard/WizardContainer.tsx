'use client';

import { useState, useCallback } from 'react';
import StepStart, { SourceType, SOURCE_TYPES } from './StepStart';
import StepSocialSelect from './StepSocialSelect';
import StepUpload from './StepUpload';
import StepUploading from './StepUploading';
import StepCompleted from './StepCompleted';
import ErrorBoundary from '../common/ErrorBoundary';

export const STEPS = {
  START: 1,
  SOCIAL_SELECT: 2,
  UPLOAD: 3,
  UPLOADING: 4,
  COMPLETED: 5,
} as const;

type Step = typeof STEPS[keyof typeof STEPS];

interface WizardContainerProps {
  onExitCase?: () => void;
}

export default function WizardContainer({ onExitCase }: WizardContainerProps) {
  const [step, setStep] = useState<Step>(STEPS.START);
  const [sourceType, setSourceType] = useState<SourceType | null>(null);
  const [socialPlatform, setSocialPlatform] = useState<string | null>(null);
  const [files, setFiles] = useState<File[]>([]);

  const navigateToStep = useCallback((targetStep: Step) => {
    setStep(targetStep);
  }, []);

  const getBackStepForUpload = useCallback((): Step => {
    return sourceType === SOURCE_TYPES.NON_PHONE
      ? STEPS.SOCIAL_SELECT
      : STEPS.START;
  }, [sourceType]);

  const handleSourceSelect = useCallback(
    (type: SourceType) => {
      setSourceType(type);

      switch (type) {
        case SOURCE_TYPES.NON_PHONE:
          navigateToStep(STEPS.SOCIAL_SELECT);
          break;
        case SOURCE_TYPES.UPLOAD:
          navigateToStep(STEPS.UPLOAD);
          break;
        case SOURCE_TYPES.IPHONE:
        case SOURCE_TYPES.ANDROID:
          navigateToStep(STEPS.UPLOADING);
          break;
      }
    },
    [navigateToStep]
  );

  const handleSocialSelect = useCallback(
    (platform: string) => {
      setSocialPlatform(platform);
      navigateToStep(STEPS.UPLOADING);
    },
    [navigateToStep]
  );

  const resetWizard = useCallback(() => {
    setStep(STEPS.START);
    setSourceType(null);
    setSocialPlatform(null);
    setFiles([]);
  }, []);

  const renderStep = (): JSX.Element => {
    switch (step) {
      case STEPS.START:
        return <StepStart onSelectSource={handleSourceSelect} />;

      case STEPS.SOCIAL_SELECT:
        return (
          <StepSocialSelect
            onSelectPlatform={handleSocialSelect}
            onBack={() => navigateToStep(STEPS.START)}
            onUploadFiles={() => navigateToStep(STEPS.UPLOAD)}
          />
        );

      case STEPS.UPLOAD:
        return (
          <StepUpload
            onNext={(uploadedFiles) => {
              setFiles(uploadedFiles);
              navigateToStep(STEPS.UPLOADING);
            }}
            onBack={() => navigateToStep(getBackStepForUpload())}
          />
        );

      case STEPS.UPLOADING:
        return (
          <StepUploading
            sourceType={sourceType}
            socialPlatform={socialPlatform}
            files={files}
            onComplete={() => navigateToStep(STEPS.COMPLETED)}
          />
        );

      case STEPS.COMPLETED:
        return (
          <StepCompleted
            onRestart={resetWizard}
            onBack={resetWizard}
          />
        );
    }
  };

  return (
    <ErrorBoundary>
      <div className="wizard w-full">
        {renderStep()}
      </div>
    </ErrorBoundary>
  );
}
