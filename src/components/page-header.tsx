import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  description?: string;
  className?: string;
  children?: ReactNode;
}

export function PageHeader({
  title,
  description,
  className,
  children,
}: PageHeaderProps) {
  return (
    <header
      className={cn('sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b px-4 pt-4 pb-2', className)}
    >
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold font-headline text-accent">
          {title}
        </h1>
        {children}
      </div>
      {description && (
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      )}
    </header>
  );
}
