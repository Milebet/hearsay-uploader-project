'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const isAuthenticated = document.cookie.includes('session=true');
    
    if (isAuthenticated) {
      router.replace('/upload');
    } else {
      router.replace('/login');
    }
    
    Promise.resolve().then(() => setIsLoading(false));
  }, [router]);

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black">
        <div className="text-white">Redirecting...</div>
      </main>
    );
  }

  return null;
}
