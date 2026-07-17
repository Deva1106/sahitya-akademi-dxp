import { cn } from '@/lib/utils';
import { HTMLAttributes } from 'react';

interface StackProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function Stack({
  children,
  className,
  ...props
}: StackProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-6',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}