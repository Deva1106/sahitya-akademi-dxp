import { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface MainContentProps extends HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
}

export function MainContent({
  children,
  className,
  ...props
}: MainContentProps) {
  return (
    <main
      id="main-content"
      className={cn('min-h-screen', className)}
      {...props}
    >
      {children}
    </main>
  );
}