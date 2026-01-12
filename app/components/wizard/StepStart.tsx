'use client';

import Image from 'next/image';

/**
 * Source types
 */
export const SOURCE_TYPES = {
  IPHONE: 'iphone',
  ANDROID: 'android',
  NON_PHONE: 'non-phone',
  UPLOAD: 'upload',
} as const;

export type SourceType = typeof SOURCE_TYPES[keyof typeof SOURCE_TYPES];

/**
 * Device options
 */
type DeviceOption = {
  type: SourceType;
  title: string;
  version: string;
  image: string;
  alt: string;
};

/**
 * Action options
 */
type ActionOption = {
  type: SourceType;
  text: string;
  icon: string;
  iconAlt: string;
};

const DEVICE_OPTIONS: DeviceOption[] = [
  {
    type: SOURCE_TYPES.IPHONE,
    title: 'iPhone',
    version: 'iOS versions 11.1+',
    image: '/images/iphone.png',
    alt: 'iPhone',
  },
  {
    type: SOURCE_TYPES.ANDROID,
    title: 'Android',
    version: 'OS versions 11.1+',
    image: '/images/android.png',
    alt: 'Android',
  },
];

const ACTION_OPTIONS: ActionOption[] = [
  {
    type: SOURCE_TYPES.NON_PHONE,
    text: 'Extract from a non phone source',
    icon: '/images/arrow-right.svg',
    iconAlt: 'arrow right',
  },
  {
    type: SOURCE_TYPES.UPLOAD,
    text: 'Upload files',
    icon: '/images/upload.svg',
    iconAlt: 'upload',
  },
];

type Props = {
  onSelectSource: (type: SourceType) => void;
};

export default function StepStart({ onSelectSource }: Props) {
  return (
    <div className="step-container">
      <span className="label purple">Starting extraction</span>

      <div>
        <div className="title-step">Hearsay extraction assistant</div>
        <span className="description-step">
          Follow the instructions to start the extraction
        </span>
      </div>

      <div className="grid">
        {DEVICE_OPTIONS.map((device) => (
          <div
            key={device.type}
            className="grid-item"
            onClick={() => onSelectSource(device.type)}
          >
            <Image
              src={device.image}
              alt={device.alt}
              width={48}
              height={48}
              className="device-image"
            />
            <div>
              <div className="device-title">{device.title}</div>
              <span className="device-version">{device.version}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="actions">
        {ACTION_OPTIONS.map((action) => (
          <button
            key={action.type}
            className="action-button"
            onClick={() => onSelectSource(action.type)}
          >
            {action.type === SOURCE_TYPES.NON_PHONE ? (
              <>
                {action.text}
                <Image
                  src={action.icon}
                  alt={action.iconAlt}
                  width={16}
                  height={16}
                  className="button-icon"
                />
              </>
            ) : (
              <>
                <Image
                  src={action.icon}
                  alt={action.iconAlt}
                  width={16}
                  height={16}
                  className="button-icon"
                />
                {action.text}
              </>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
