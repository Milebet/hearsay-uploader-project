'use client';

import { useEffect, useState, useRef } from 'react';

interface StepUploadingProps {
  files: File[];
  sourceType?: string | null;
  socialPlatform?: string | null;
  onComplete: () => void;
}

function StepUploading({
  files,
  sourceType,
  socialPlatform,
  onComplete,
}: StepUploadingProps) {
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [hasStarted, setHasStarted] = useState(false);

  const sourceName =
    socialPlatform ||
    (sourceType === 'non-phone' ? 'Files' : sourceType) ||
    'Files';

    useEffect(() => {
      if (hasStarted) return;
      
      let interval: NodeJS.Timeout;
      setHasStarted(true);
    
      const processUpload = async () => {
        // Case 1: Upload files - real API call
        if (files && files.length > 0) {
          try {
            console.log('Starting file upload...');
            const formData = new FormData();
            files.forEach((file) => formData.append('files', file));
    
            const res = await fetch('/api/upload', {
              method: 'POST',
              body: formData,
            });
    
            if (!res.ok) throw new Error('Upload failed');
            console.log('Upload successful, starting progress...');
    
            // Simulate progress after successful upload
            let current = 0;
            interval = setInterval(() => {
              current += 10;
              setProgress(current);
              console.log('Progress:', current);
    
              if (current >= 100) {
                clearInterval(interval);
                setTimeout(onComplete, 500);
              }
            }, 300);
          } catch (err) {
            console.error('Upload failed:', err);
            setError('Upload Error');
          }
        }
        // Case 2: iPhone/Android/Social networks - simulate process only
        else if (sourceType === 'iphone' || sourceType === 'android' || socialPlatform) {
          console.log('Starting simulation for:', sourceType || socialPlatform);
          // Just simulate the progress without API call
          let current = 0;
          interval = setInterval(() => {
            current += 10;
            setProgress(current);
            console.log('Simulation progress:', current);
    
            if (current >= 100) {
              clearInterval(interval);
              setTimeout(onComplete, 500);
            }
          }, 300);
        }
        // Case 3: No files and no source - error
        else {
          console.log('No files or source selected');
          setError('No files or source selected');
        }
      };
    
      processUpload();
    
      return () => {
        if (interval) clearInterval(interval);
      };
    }, []);

  if (error) {
    return (
      <div className="step-container">
        <span className="label red">Upload failed</span>
        
        <div>
          <div className="title-step">Upload Error</div>
          <span className="description-step">
            There was an error uploading your files
          </span>
        </div>

        <div className="progress-wrapper">
          <img
            src="/images/uploading.png"
            alt="Upload Error"
            className="uploading-icon"
          />
          <p className="error-text">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="step-container">
      <span className="label green">Uploading in progress</span>

      <div>
        <div className="title-step">{`${sourceName} Extraction Assistant`}</div>
        <span className="description-step">
          {`${sourceName} extraction in progress`}
        </span>
      </div>

      <div className="progress-wrapper">
        <img
          src="/images/uploading.png"
          alt="Uploading"
          className="uploading-icon"
        />
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="loading-section">
          <div className="loading-spinner"></div>
          <span className="loading-text">
            {progress < 100 ? `Uploading ${progress}%` : 'Upload Complete'}
          </span>
        </div>
      </div>

      <div className="warning">Do not close app while uploading</div>
    </div>
  );
}

export default StepUploading;
