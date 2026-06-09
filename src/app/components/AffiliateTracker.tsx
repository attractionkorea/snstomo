import { useEffect, useState } from "react";
import { projectId, publicAnonKey } from "../utils/supabase/info";

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-3be37bca`;

/**
 * 어필리에이트 추적 컴포넌트
 * URL에 ref 또는 parent/grade/rate 파라미터가 있으면 클릭을 추적하고 snstomo.co.jp로 리디렉션
 */
export default function AffiliateTracker() {
  const [hasTracking, setHasTracking] = useState(false);

  useEffect(() => {
    // 🔥 성능 최적화: requestIdleCallback으로 메인 스레드 차단 방지
    const runTracking = () => {
      // URL에서 파라미터 가져오기
      const urlParams = new URLSearchParams(window.location.search);
      const affiliateId = urlParams.get('ref');
      const parent = urlParams.get('parent');
      const grade = urlParams.get('grade');
      const rate = urlParams.get('rate');
      
      // ref 파라미터가 있는 경우 (기존 로직)
      if (affiliateId) {
      setHasTracking(true);
      console.log('🔍 어필리에이트 추적 시작 (ref):', affiliateId);

      // 로컬스토리지에 어필리에이트 정보 저장 (영구 추적 - 만료 없음)
      const expiryDate = new Date();
      expiryDate.setFullYear(expiryDate.getFullYear() + 100); // 100년 후 만료 = 사실상 영구
      
      const affiliateData = {
        id: affiliateId,
        expiry: expiryDate.toISOString(),
        timestamp: new Date().toISOString()
      };
      
      localStorage.setItem('snstomo_affiliate', JSON.stringify(affiliateData));
      console.log('✅ 어필리에이트 정보 저장 완료 (영구 추적)');

      // 백그라운드에서 클릭 추적 (리디렉션을 차단하지 않음)
      fetch(`${API_BASE}/track/click`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify({
          affiliateId: affiliateId,
          referrer: document.referrer || '',
          userAgent: navigator.userAgent || ''
        })
      })
      .then(response => response.json())
      .then(data => {
        if (data.success && data.clickId) {
          localStorage.setItem('snstomo_click_id', data.clickId);
          console.log('✅ 클릭 추적 완료:', data.clickId);
        }
      })
      .catch(error => {
        console.error('❌ 클릭 추적 오류:', error);
      });

        // 즉시 리디렉션 (API 응답을 기다리지 않음)
        setTimeout(() => {
          console.log('🔄 snstomo.co.jp로 리디렉션...');
          window.location.href = `https://snstomo.co.jp?ref=${affiliateId}`;
        }, 500);
      }
      // parent/grade/rate 파라미터가 있는 경우 (새로운 추적 시스템)
      else if (parent || grade || rate) {
        setHasTracking(true);
        console.log('🔍 URL 파라미터 추적 시작:', { parent, grade, rate });

        // 백그라운드에서 파라미터 추적
        fetch(`${API_BASE}/track/params`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify({
            parent: parent || '',
            grade: grade || '',
            rate: rate || '',
            referrer: document.referrer || '',
            userAgent: navigator.userAgent || '',
            timestamp: new Date().toISOString()
          })
        })
        .then(response => response.json())
        .then(data => {
          console.log('✅ URL 파라미터 추적 완료:', data);
        })
        .catch(error => {
          console.error('❌ URL 파라미터 추적 오류:', error);
        });

        // 파라미터를 포함하여 snstomo.co.jp로 리디렉션
        setTimeout(() => {
          const redirectParams = new URLSearchParams();
          if (parent) redirectParams.set('parent', parent);
          if (grade) redirectParams.set('grade', grade);
          if (rate) redirectParams.set('rate', rate);
          
          const redirectUrl = `https://snstomo.co.jp?${redirectParams.toString()}`;
          console.log('🔄 snstomo.co.jp로 리디렉션:', redirectUrl);
          window.location.href = redirectUrl;
        }, 500);
      }
    };
    
    // 🔥 메인 스레드 양보: requestIdleCallback 또는 setTimeout 사용
    if ('requestIdleCallback' in window) {
      (window as any).requestIdleCallback(runTracking, { timeout: 2000 });
    } else {
      setTimeout(runTracking, 0);
    }
  }, []);

  if (!hasTracking) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-white z-[9999] flex items-center justify-center">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
        <div>
          <p className="text-gray-900 mb-2">リダイレクト中...</p>
          <p className="text-sm text-gray-600">SNSTOMOメインサイトへ移動しています</p>
        </div>
      </div>
    </div>
  );
}