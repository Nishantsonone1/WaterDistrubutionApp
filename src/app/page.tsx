'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/auth-provider';
import { Logo } from '@/components/logo';

export default function SplashPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Wait for the loading to finish
    if (!loading) {
      // Redirect based on user's auth state
      if (user) {
        if (user.role === 'vendor') {
          router.replace('/vendor/dashboard');
        } else {
          router.replace('/home');
        }
      } else {
        router.replace('/login');
      }
    }
  }, [user, loading, router]);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 bg-background p-4 text-center">
      <div className="animate-pulse">
        <Logo className="h-24 w-24 text-accent" />
      </div>
      <h1 className="text-4xl font-bold font-headline text-accent">
        Jal Jeevan
      </h1>
      <p className="text-muted-foreground">
        Refreshing your life, one drop at a time.
      </p>
    </div>
  );
}
