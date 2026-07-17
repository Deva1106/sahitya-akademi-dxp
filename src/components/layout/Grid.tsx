import { cn } from '@/lib/utils';
import { HTMLAttributes } from 'react';

interface GridProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function Grid({
  children,
  className,
  ...props
}: GridProps) {
  return (
    <div
      className={cn(
        'grid gap-6',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}