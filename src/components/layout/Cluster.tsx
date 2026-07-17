import { cn } from '@/lib/utils';
import { HTMLAttributes } from 'react';

interface ClusterProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function Cluster({
  children,
  className,
  ...props
}: ClusterProps) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-4',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}