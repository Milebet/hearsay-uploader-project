'use client';

import Image from 'next/image';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

interface HeaderProps {
  title?: string;
  buttonText?: string;
  onButtonClick?: () => void;
}

export default function Header({ title, buttonText, onButtonClick }: HeaderProps) {
  const { logout } = useAuth();
  const router = useRouter();

  const handleDefaultLogout = () => {
    logout();
    router.push('/login');
  };

  const handleButtonClick = onButtonClick || handleDefaultLogout;
  const displayTitle = title || "Hearsay Extraction Assistant";
  const displayButtonText = buttonText || "Logout";

  return (
    <header className="bg-black text-white p-4 flex items-center justify-between">
      <div className="flex items-center">
        <Image
          src="/images/hearsay-logo.svg"
          alt="Hearsay Logo"
          width={48}
          height={48}
          className="h-12 w-auto"
        />
      </div>
      
      <div className="text-sm font-medium">
        {displayTitle}
      </div>

      <button
        onClick={handleButtonClick}
        className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md transition-colors text-sm"
      >
        {displayButtonText}
      </button>
    </header>
  );
}