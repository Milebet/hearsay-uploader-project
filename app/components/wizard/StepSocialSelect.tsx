'use client';

import Image from 'next/image';

type SocialPlatform = {
  name: string;
  image: string;
  alt: string;
};

const SOCIAL_PLATFORMS: SocialPlatform[] = [
  {
    name: 'Facebook',
    image: '/images/facebook.png',
    alt: 'Facebook',
  },
  {
    name: 'Instagram',
    image: '/images/instagram.png',
    alt: 'Instagram',
  },
  {
    name: 'Snapchat',
    image: '/images/snapchat.png',
    alt: 'Snapchat',
  },
];

type Props = {
  onSelectPlatform: (platform: string) => void;
  onBack: () => void;
  onUploadFiles: () => void;
};

export default function StepSocialSelect({
  onSelectPlatform,
  onBack,
  onUploadFiles,
}: Props) {
  return (
    <div className="step-container">
      <span className="label purple">Starting extraction</span>

      <div>
        <div className="title-step">Hearsay Extraction Assistant</div>
        <span className="description-step">
          Follow the instructions to start the extraction
        </span>
      </div>

      <div className="grid">
        {SOCIAL_PLATFORMS.map((platform) => (
          <div
            key={platform.name}
            className="social-item"
            onClick={() => onSelectPlatform(platform.name)}
          >
            <Image
              src={platform.image}
              alt={platform.alt}
              width={48}
              height={48}
              className="social-image"
            />
            <span className="social-title">{platform.name}</span>
          </div>
        ))}
      </div>

      <div className="actions">
        <button className="action-button" onClick={onUploadFiles}>
          <Image
            src="/images/upload.svg"
            alt="upload"
            width={16}
            height={16}
            className="button-icon"
          />
          Or, Upload files
        </button>

        <button className="action-button" onClick={onBack}>
          Back
        </button>
      </div>
    </div>
  );
}
