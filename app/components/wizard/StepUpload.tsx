'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';

const ACCEPTED_FILE_TYPES = [
  '.jpg', '.jpeg', '.png', '.pdf', '.doc', '.docx',
  '.txt', '.zip', '.mp4', '.mov', '.avi'
] as const;

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB

interface StepUploadProps {
  onNext: (files: File[]) => void;
  onBack: () => void;
}

interface SelectedFile {
  id: string;
  file: File;
  name: string;
  size: number;
}

function StepUpload({ onNext, onBack }: StepUploadProps) {
  const [selectedFiles, setSelectedFiles] = useState<SelectedFile[]>([]);
  const [error, setError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const clearError = () => setError(null);

  const validateFile = (file: File): boolean => {
    try {
      const extension = '.' + file.name.split('.').pop()?.toLowerCase();

      if (!extension || !ACCEPTED_FILE_TYPES.includes(extension)) {
        throw new Error(
          `File type ${extension} is not supported. Accepted types: ${ACCEPTED_FILE_TYPES.join(', ')}`
        );
      }

      if (file.size > MAX_FILE_SIZE) {
        throw new Error(`"${file.name}" exceeds 50MB limit`);
      }

      if (file.size === 0) {
        throw new Error(`"${file.name}" is empty`);
      }

      return true;
    } catch (err) {
      setError((err as Error).message);
      return false;
    }
  };

  const generateFileId = (file: File): string =>
    `${file.name}-${file.size}-${file.lastModified}`;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      clearError();
      const files = Array.from(e.target.files ?? []);
      if (!files.length) return;

      const validFiles = files.filter(validateFile);
      if (!validFiles.length) return;

      const mapped: SelectedFile[] = validFiles.map((file) => ({
        id: generateFileId(file),
        file,
        name: file.name,
        size: file.size,
      }));

      setSelectedFiles((prev) => {
        const existingIds = prev.map((f) => f.id);
        const newFiles = mapped.filter((f) => !existingIds.includes(f.id));

        if (!newFiles.length) {
          setError('These files were already added');
          return prev;
        }

        return [...prev, ...newFiles];
      });
    } finally {
      if (e.target) e.target.value = '';
    }
  };

  const removeFile = (fileId: string) => {
    setSelectedFiles((prev) => prev.filter((f) => f.id !== fileId));
  };

  const handleNext = () => {
    onNext(selectedFiles.map((f) => f.file));
  };

  return (
    <div className="step-container">
      <span className="label purple">Upload files</span>

      <div>
        <div className="title-step">File Upload</div>
        <span className="description-step">
          Select files to upload for review.
        </span>
      </div>

      <div className="upload-area">
        <Image src="/images/folder.png" alt="Folder" width={64} height={64} className="folder-icon" />
        <span className="upload-text">Find files to upload</span>

        <button
          className="browse-button"
          onClick={() => fileInputRef.current?.click()}
        >
          Browse
        </button>

        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept={ACCEPTED_FILE_TYPES.join(',')}
          hidden
          onChange={handleFileChange}
        />
      </div>

      {error && (
        <div className="error-message">
          <span className="error-text">{error}</span>
          <button className="error-close" onClick={clearError}>
            ×
          </button>
        </div>
      )}

      {selectedFiles.length > 0 && (
        <div className="files-list">
          {selectedFiles.map((file) => (
            <div key={file.id} className="file-item">
              <Image
                src="/images/check-circle.png"
                alt="Added"
                width={20}
                height={20}
                className="file-icon"
              />
              <span className="file-name">{file.name}</span>
              <Image
                src="/images/x.png"
                alt="Remove"
                width={16}
                height={16}
                className="remove-icon"
                onClick={() => removeFile(file.id)}
              />
            </div>
          ))}
        </div>
      )}

      <div className="actions">
        <button
          className="purple-button"
          onClick={handleNext}
          disabled={selectedFiles.length === 0}
        >
          Upload Now
        </button>

        <button className="action-button" onClick={onBack}>
          Back
        </button>
      </div>
    </div>
  );
}

export default StepUpload;
