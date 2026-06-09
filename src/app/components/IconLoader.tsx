import { lazy, Suspense, ComponentType } from 'react';
import { LucideProps } from 'lucide-react';

/**
 * 🔥 아이콘 동적 로딩 최적화
 * 초기 번들에서 아이콘을 제외하고 필요할 때만 로드
 */

interface IconLoaderProps extends LucideProps {
  name: string;
  fallback?: React.ReactNode;
}

// 🎯 아이콘 동적 import 맵
const iconImports: Record<string, () => Promise<{ default: ComponentType<LucideProps> }>> = {
  Instagram: () => import('lucide-react').then(mod => ({ default: mod.Instagram })),
  Youtube: () => import('lucide-react').then(mod => ({ default: mod.Youtube })),
  Music2: () => import('lucide-react').then(mod => ({ default: mod.Music2 })),
  Twitter: () => import('lucide-react').then(mod => ({ default: mod.Twitter })),
  Facebook: () => import('lucide-react').then(mod => ({ default: mod.Facebook })),
  MessageCircle: () => import('lucide-react').then(mod => ({ default: mod.MessageCircle })),
  Music: () => import('lucide-react').then(mod => ({ default: mod.Music })),
  Radio: () => import('lucide-react').then(mod => ({ default: mod.Radio })),
  MessageSquare: () => import('lucide-react').then(mod => ({ default: mod.MessageSquare })),
  Mic: () => import('lucide-react').then(mod => ({ default: mod.Mic })),
  Image: () => import('lucide-react').then(mod => ({ default: mod.Image })),
  Linkedin: () => import('lucide-react').then(mod => ({ default: mod.Linkedin })),
  Reddit: () => import('lucide-react').then(mod => ({ default: mod.Reddit })),
  Star: () => import('lucide-react').then(mod => ({ default: mod.Star })),
  Shield: () => import('lucide-react').then(mod => ({ default: mod.Shield })),
  Clock: () => import('lucide-react').then(mod => ({ default: mod.Clock })),
  Users: () => import('lucide-react').then(mod => ({ default: mod.Users })),
  ArrowRight: () => import('lucide-react').then(mod => ({ default: mod.ArrowRight })),
  Check: () => import('lucide-react').then(mod => ({ default: mod.Check })),
  ChevronDown: () => import('lucide-react').then(mod => ({ default: mod.ChevronDown })),
  Menu: () => import('lucide-react').then(mod => ({ default: mod.Menu })),
  X: () => import('lucide-react').then(mod => ({ default: mod.X })),
  ExternalLink: () => import('lucide-react').then(mod => ({ default: mod.ExternalLink })),
  TrendingUp: () => import('lucide-react').then(mod => ({ default: mod.TrendingUp })),
  Award: () => import('lucide-react').then(mod => ({ default: mod.Award })),
  Zap: () => import('lucide-react').then(mod => ({ default: mod.Zap })),
};

/**
 * 🚀 사용법:
 * <IconLoader name="Instagram" className="w-6 h-6" />
 * 
 * 효과: 초기 번들에서 아이콘 제외 → 필요할 때만 로드
 */
export default function IconLoader({ name, fallback = null, ...props }: IconLoaderProps) {
  const iconImport = iconImports[name];
  
  if (!iconImport) {
    console.warn(`Icon "${name}" not found in IconLoader`);
    return fallback;
  }

  const LazyIcon = lazy(iconImport);

  return (
    <Suspense fallback={fallback}>
      <LazyIcon {...props} />
    </Suspense>
  );
}
