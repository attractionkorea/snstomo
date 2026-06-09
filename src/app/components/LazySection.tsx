import { useEffect, useRef, useState, ReactNode } from 'react';

interface LazySectionProps {
  children: ReactNode;
  id?: string;
  rootMargin?: string;
  fallback?: ReactNode;
  className?: string;
}

/**
 * 🔥 DOM 크기 최적화: Intersection Observer 기반 Lazy Section
 * 뷰포트에 진입할 때만 컴포넌트를 렌더링하여 초기 DOM 크기를 대폭 감소
 */
export default function LazySection({ 
  children, 
  id, 
  rootMargin = '200px',
  fallback = <div className="h-20" />,
  className = ''
}: LazySectionProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [hasRendered, setHasRendered] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasRendered) {
          // 한 번 렌더링되면 계속 유지 (스크롤 업/다운 시 깜빡임 방지)
          setIsVisible(true);
          setHasRendered(true);
        }
      },
      {
        rootMargin, // 뷰포트 진입 전 미리 로드 (스무스한 UX)
        threshold: 0.01
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [hasRendered, rootMargin]);

  return (
    <div ref={sectionRef} id={id} className={className}>
      {isVisible ? children : fallback}
    </div>
  );
}
