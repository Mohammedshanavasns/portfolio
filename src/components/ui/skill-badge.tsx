import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface SkillBadgeProps {
  children: React.ReactNode;
  className?: string;
}

export function SkillBadge({ children, className }: SkillBadgeProps) {
  return (
    <Badge 
      variant="secondary" 
      className={cn(
        "px-4 py-2 text-sm font-medium bg-white/80 text-gray-700 border border-gray-200 hover:bg-white transition-colors",
        className
      )}
    >
      {children}
    </Badge>
  );
}