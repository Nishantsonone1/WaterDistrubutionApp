import { cn } from '@/lib/utils';

export function AppContainer({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex justify-center bg-gray-100 dark:bg-gray-900">
      <div className="relative flex h-[100dvh] w-full max-w-md flex-col overflow-y-auto bg-background shadow-2xl">
        {children}
      </div>
    </main>
  );
}
