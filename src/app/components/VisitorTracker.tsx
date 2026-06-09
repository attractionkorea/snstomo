import { useEffect, useRef } from 'react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

/**
 * 방문자 추적 컴포넌트
 * - 페이지 방문 시 referrer, source, medium, keyword 등을 추적
 * - 체류시간, 스크롤 깊이 추적
 * - 재방문 횟수 추적
 * - 백엔드 API로 데이터 전송
 */
export default function VisitorTracker() {
  const sessionIdRef = useRef<string>('');
  const startTimeRef = useRef<number>(0);
  const maxScrollRef = useRef<number>(0);
  const isTrackingRef = useRef<boolean>(false);
  
  useEffect(() => {
    // 🔥 성능 최적화: 추적을 지연하여 메인 스레드 차단 방지
    const initTracking = () => {
      const trackVisitor = async () => {
        try {
        // Referrer 정보 가져오기
        const referrer = document.referrer || '';
        const url = new URL(window.location.href);
        
        // UTM 파라미터 추출
        const utmSource = url.searchParams.get('utm_source') || '';
        const utmMedium = url.searchParams.get('utm_medium') || '';
        const utmCampaign = url.searchParams.get('utm_campaign') || '';
        const utmTerm = url.searchParams.get('utm_term') || '';
        const utmContent = url.searchParams.get('utm_content') || '';
        
        // 🔥 검색 엔진 및 키워드 감지 (개선됨)
        let searchEngine = '';
        let searchKeyword = '';
        
        // 1. UTM term에서 키워드 추출 (가장 우선)
        if (utmTerm) {
          searchKeyword = utmTerm;
          searchEngine = utmSource || 'paid_search';
        }
        
        // 2. Referrer에서 검색 엔진 키워드 추출
        if (!searchKeyword && referrer) {
          try {
            const referrerUrl = new URL(referrer);
            const hostname = referrerUrl.hostname.toLowerCase();
            
            // Google 검색 (google.com, google.co.jp, google.co.kr 등)
            if (hostname.includes('google')) {
              searchEngine = 'google';
              searchKeyword = referrerUrl.searchParams.get('q') || '';
            }
            // Yahoo 검색 (yahoo.co.jp 등)
            else if (hostname.includes('yahoo')) {
              searchEngine = 'yahoo';
              searchKeyword = referrerUrl.searchParams.get('p') || referrerUrl.searchParams.get('q') || '';
            }
            // Bing 검색
            else if (hostname.includes('bing')) {
              searchEngine = 'bing';
              searchKeyword = referrerUrl.searchParams.get('q') || '';
            }
            // Baidu 검색
            else if (hostname.includes('baidu')) {
              searchEngine = 'baidu';
              searchKeyword = referrerUrl.searchParams.get('wd') || referrerUrl.searchParams.get('word') || '';
            }
            // Naver 검색
            else if (hostname.includes('naver')) {
              searchEngine = 'naver';
              searchKeyword = referrerUrl.searchParams.get('query') || referrerUrl.searchParams.get('where') || '';
            }
            // DuckDuckGo
            else if (hostname.includes('duckduckgo')) {
              searchEngine = 'duckduckgo';
              searchKeyword = referrerUrl.searchParams.get('q') || '';
            }
          } catch (e) {
            console.log('Referrer parsing failed:', e);
          }
        }
        
        // 트래픽 소스 분류
        let source = utmSource || '';
        let medium = utmMedium || '';
        
        if (!source && referrer) {
          const referrerUrl = new URL(referrer);
          source = referrerUrl.hostname;
          
          // 매체 자동 분류
          if (searchEngine) {
            medium = 'organic';
          } else if (referrerUrl.hostname.includes('facebook') || 
                     referrerUrl.hostname.includes('instagram') ||
                     referrerUrl.hostname.includes('twitter') ||
                     referrerUrl.hostname.includes('linkedin')) {
            medium = 'social';
          } else {
            medium = 'referral';
          }
        } else if (!source) {
          source = 'direct';
          medium = 'none';
        }
        
        // 세션 ID 생성 (브라우저 세션당 고유)
        let sessionId = sessionStorage.getItem('visitor_session_id');
        if (!sessionId) {
          sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
          sessionStorage.setItem('visitor_session_id', sessionId);
        }
        sessionIdRef.current = sessionId;
        
        // 재방문 횟수 추적 (localStorage)
        const visitCountKey = 'visitor_visit_count';
        let visitCount = parseInt(localStorage.getItem(visitCountKey) || '0');
        visitCount += 1;
        localStorage.setItem(visitCountKey, visitCount.toString());
        
        // 시작 시간 기록
        startTimeRef.current = Date.now();
        
        // 방문자 정보 수집
        const visitorData = {
          sessionId,
          timestamp: new Date().toISOString(),
          referrer,
          source,
          medium,
          campaign: utmCampaign,
          term: utmTerm,
          content: utmContent,
          searchEngine,
          searchKeyword,
          userAgent: navigator.userAgent,
          language: navigator.language,
          screenResolution: `${window.screen.width}x${window.screen.height}`,
          viewport: `${window.innerWidth}x${window.innerHeight}`,
          currentUrl: window.location.href,
          pathname: window.location.pathname,
          visitCount, // 재방문 횟수
          scrollDepth: 0, // 초기값
          timeOnPage: 0 // 초기값
        };
        
        // 🔥 디버그: 추적 데이터 확인
        console.log('📊 방문자 추적 시작:', {
          source,
          medium,
          searchEngine,
          searchKeyword: searchKeyword || '(없음)',
          term: utmTerm || '(없음)',
          referrer: referrer || '(직접 유입)',
          visitCount
        });
        
        // 백엔드로 전송 (비동기)
        fetch(`https://${projectId}.supabase.co/functions/v1/make-server-3be37bca/track/visitor`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify(visitorData)
        }).then(res => res.json()).then(data => {
          console.log('✅ 방문자 추적 성공:', data);
        }).catch(err => {
          console.log('⚠️ 방문자 추적 대기 중:', err);
        });
        
        isTrackingRef.current = true;
        
      } catch (error) {
        // 에러 발생 시 조용히 처리 (사용자 경험에 영향 없음)
        console.log('Visitor tracking skipped');
      }
    };
    
    // 페이지 로드 후 약간의 지연을 두고 추적 (성능 영향 최소화)
    const timer = setTimeout(trackVisitor, 1000);
    
    // 스크롤 깊이 추적
    const updateScrollDepth = () => {
      if (!isTrackingRef.current) return;
      
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      
      // 스크롤 깊이 계산 (백분율)
      const scrollDepth = Math.min(
        100,
        Math.round(((scrollTop + windowHeight) / documentHeight) * 100)
      );
      
      // 최대 스크롤 깊이 업데이트
      if (scrollDepth > maxScrollRef.current) {
        maxScrollRef.current = scrollDepth;
      }
    };
    
    // 🔥 체류시간 및 스크롤 데이터 전송 (개선됨)
    const sendSessionUpdate = (useBeacon = false) => {
      if (!isTrackingRef.current || !sessionIdRef.current) return;
      
      const timeOnPage = Math.round((Date.now() - startTimeRef.current) / 1000); // 초 단위
      const scrollDepth = maxScrollRef.current;
      
      // 최소 1초 이상 체류한 경우만 업데이트
      if (timeOnPage < 1) return;
      
      const payload = JSON.stringify({
        sessionId: sessionIdRef.current,
        timeOnPage,
        scrollDepth
      });
      
      const url = `https://${projectId}.supabase.co/functions/v1/make-server-3be37bca/track/visitor/update`;
      
      // 🔥 페이지 이탈 시에는 Beacon API 사용 (더 신뢰성 높음)
      if (useBeacon && navigator.sendBeacon) {
        const blob = new Blob([payload], { type: 'application/json' });
        navigator.sendBeacon(url, blob);
        console.log(`📤 Beacon sent: ${timeOnPage}초 체류, ${scrollDepth}% 스크롤`);
      } else {
        // 일반 fetch 사용
        fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`
          },
          body: payload,
          keepalive: true // 🔥 페이지 종료 후에도 요청 완료 보장
        }).catch(err => {
          console.log('Session update queued');
        });
      }
    };
    
    // 🔥 클릭 이벤트 추적 (모든 클릭을 감지)
    let clickCount = 0;
    let lastClickSendTime = Date.now();
    
    const trackClick = (e: MouseEvent) => {
      if (!isTrackingRef.current || !sessionIdRef.current) return;
      
      clickCount++;
      
      // 30초마다 또는 50회마다 한 번씩 서버에 전송 (성능 최적화)
      const now = Date.now();
      const timeSinceLastSend = now - lastClickSendTime;
      
      if (clickCount % 50 === 0 || timeSinceLastSend >= 30000) {
        const clickData = {
          sessionId: sessionIdRef.current,
          clickCount,
          timestamp: new Date().toISOString()
        };
        
        fetch(`https://${projectId}.supabase.co/functions/v1/make-server-3be37bca/track/visitor/clicks`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify(clickData),
          keepalive: true
        }).then(() => {
          lastClickSendTime = now;
        }).catch(err => {
          console.log('Click tracking queued');
        });
      }
    };
    
    // 클릭 이벤트 리스너 등록
    document.addEventListener('click', trackClick, { passive: true });
    
    // 스크롤 이벤트 리스너
    window.addEventListener('scroll', updateScrollDepth, { passive: true });
    
    // 🔥 주기적으로 세션 데이터 업데이트 (30초마다 - 성능 최적화)
    const updateInterval = setInterval(() => sendSessionUpdate(false), 30000);
    
    // 🔥 페이지 이탈 시 최종 데이터 전송 (Beacon API 사용)
    const sendFinalData = () => {
      // 최종 클릭 수 전송
      if (clickCount > 0) {
        const clickData = JSON.stringify({
          sessionId: sessionIdRef.current,
          clickCount,
          timestamp: new Date().toISOString()
        });
        
        const clickBlob = new Blob([clickData], { type: 'application/json' });
        navigator.sendBeacon(
          `https://${projectId}.supabase.co/functions/v1/make-server-3be37bca/track/visitor/clicks`,
          clickBlob
        );
      }
      
      // 체류시간 및 스크롤 전송
      sendSessionUpdate(true);
    };
    
    const handleBeforeUnload = () => {
      sendFinalData();
    };
    
    // 🔥 pagehide 이벤트 추가 (모바일 Safari에서 더 신뢰성 높음)
    const handlePageHide = () => {
      sendFinalData();
    };
    
    // 🔥 visibilitychange 이벤트로 탭 전환/백그라운드 이동 시 데이터 저장
    const handleVisibilityChange = () => {
      if (document.hidden) {
        sendSessionUpdate(false);
      }
    };
    
    window.addEventListener('beforeunload', handleBeforeUnload);
    window.addEventListener('pagehide', handlePageHide); // 🔥 모바일 지원 개선
    document.addEventListener('visibilitychange', handleVisibilityChange);
    
      return () => {
        clearTimeout(timer);
        clearInterval(updateInterval);
        document.removeEventListener('click', trackClick);
        window.removeEventListener('scroll', updateScrollDepth);
        window.removeEventListener('beforeunload', handleBeforeUnload);
        window.removeEventListener('pagehide', handlePageHide);
        document.removeEventListener('visibilitychange', handleVisibilityChange);
        
        // 🔥 컴포넌트 언마운트 시 최종 데이터 전송 (Beacon 사용)
        sendSessionUpdate(true);
      };
    };
    
    // 🔥 메인 스레드 양보: 2초 후 추적 시작 (페이지 로드 완료 후)
    if ('requestIdleCallback' in window) {
      (window as any).requestIdleCallback(initTracking, { timeout: 3000 });
    } else {
      setTimeout(initTracking, 2000);
    }
    
    return () => {}; // 빈 cleanup 함수
  }, []);
  
  // 이 컴포넌트는 UI를 렌더링하지 않음
  return null;
}
