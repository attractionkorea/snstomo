import { projectId, publicAnonKey } from '../utils/supabase/info';

/**
 * 버튼 클릭 추적 훅
 * 사용법: const trackClick = useButtonTracker();
 * 버튼에서: onClick={() => trackClick('button_name', 'category')}
 */
export const useButtonTracker = () => {
  const trackClick = async (buttonName: string, category: string = 'general', additionalData?: Record<string, any>) => {
    try {
      // 세션 ID 가져오기 (VisitorTracker에서 생성한 것과 동일)
      let sessionId = sessionStorage.getItem('visitor_session_id');
      
      // 세션 ID가 없으면 새로 생성
      if (!sessionId) {
        sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        sessionStorage.setItem('visitor_session_id', sessionId);
      }
      
      // 재방문 횟수 가져오기
      const visitCount = parseInt(localStorage.getItem('visitor_visit_count') || '0');
      
      const clickData = {
        sessionId,
        buttonName,
        category,
        timestamp: new Date().toISOString(),
        pathname: window.location.pathname,
        url: window.location.href,
        visitCount,
        ...additionalData
      };

      // 백엔드로 전송 (비동기, 사용자 경험에 영향 없음)
      fetch(`https://${projectId}.supabase.co/functions/v1/make-server-3be37bca/track/button`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify(clickData)
      }).catch(err => {
        // 추적 실패는 조용히 처리
        console.log('Button tracking queued');
      });
    } catch (error) {
      // 에러 발생 시 조용히 처리
      console.log('Button tracking skipped');
    }
  };

  return trackClick;
};

/**
 * 버튼 클릭 추적이 가능한 래퍼 컴포넌트
 * 사용법: <TrackedButton buttonName="signup_cta" category="conversion">...</TrackedButton>
 */
interface TrackedButtonProps {
  buttonName: string;
  category?: string;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  [key: string]: any;
}

export const TrackedButton: React.FC<TrackedButtonProps> = ({ 
  buttonName, 
  category = 'general', 
  onClick, 
  children,
  className = '',
  ...props 
}) => {
  const trackClick = useButtonTracker();

  const handleClick = () => {
    trackClick(buttonName, category);
    if (onClick) {
      onClick();
    }
  };

  return (
    <button onClick={handleClick} className={className} {...props}>
      {children}
    </button>
  );
};
