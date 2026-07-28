import { ElementType } from 'react';
import { cn } from '@/lib/utils';

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

type HeadingSize = 'display' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

type HeadingColor = 'default' | 'muted' | 'primary' | 'white' |'inherit';

interface HeadingProps {
  level?: HeadingLevel;
  size?: HeadingSize;
  color?: HeadingColor;
  className?: string;
  children: React.ReactNode;
}

const sizeClasses: Record<HeadingSize, string> = {
  display: 'font-heading text-5xl lg:text-7xl font-bold tracking-tight text-balance',
  h1: 'font-heading text-4xl lg:text-5xl font-bold tracking-tight text-balance',
  h2: 'font-heading text-3xl lg:text-4xl font-bold',
  h3: 'font-heading text-2xl lg:text-3xl font-semibold',
  h4: 'font-heading text-xl lg:text-2xl font-semibold',
  h5: 'font-heading text-lg font-semibold',
  h6: 'font-heading text-base font-semibold',
};

const colorClasses: Record<HeadingColor, string> = {
  default: 'text-foreground',
  muted: 'text-muted-foreground',
  primary: 'text-primary',
  white: 'text-white',
  inherit: "text-inherit"
};

export function Heading({
  level = 2,
  size = 'h2',
  color = 'default',
  className,
  children,
}: HeadingProps) {
  const Component = `h${level}` as ElementType;

  return (
    <Component className={cn(sizeClasses[size], colorClasses[color], className)}>
      {children}
    </Component>
  );
}
