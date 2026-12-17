import type { HTMLAttributes } from 'react';
import { cn } from '../../utils/cn';
export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

export function Card({ className, hover = false, ...props }: CardProps) {
  return (
    <div
      {...props}
      className={cn(
        'rounded-2xl border border-border bg-card text-card-foreground shadow-sm transition-all duration-300',
        hover && 'hover:shadow-xl hover:-translate-y-1',
        className,
      )}
    />
  );
}

export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  title?: string;
  subtitle?: string;
}

export function CardHeader({ className, title, subtitle, ...props }: CardHeaderProps) {
  return (
    <div className={cn('px-6 py-4', className)} {...props}>
      {title && <h3 className="text-lg font-semibold text-foreground">{title}</h3>}
      {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

export interface CardContentProps extends HTMLAttributes<HTMLDivElement> {}
export function CardContent({ className, ...props }: CardContentProps) {
  return (
    <div className={cn('px-6 py-4', className)} {...props} />
  );
}

export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {}
export function CardFooter({ className, ...props }: CardFooterProps) {
  return (
    <div className={cn('px-6 py-4 flex items-center justify-between border-t border-border/50', className)} {...props} />
  );
}
