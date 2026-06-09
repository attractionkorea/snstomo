import { Button } from "./ui/button";
import { useState, useEffect } from "react";

// LINE 공식 로고 SVG 컴포넌트
const LineOfficialLogo = ({ className }: { className?: string }) => (
  <div className={`${className} flex items-center justify-center bg-white rounded-lg px-2 py-1`}>
    <svg width="32" height="10" viewBox="0 0 32 10" fill="none" aria-hidden="true">
      <path d="M2.5 1.5h-2v7h2v-7zM9.5 1.5h-2v5.25c0 .414-.336.75-.75.75s-.75-.336-.75-.75V1.5h-2v5.25c0 1.518 1.232 2.75 2.75 2.75s2.75-1.232 2.75-2.75V1.5zM16.5 1.5h-4v7h2V6h2c1.1 0 2-.9 2-2s-.9-2-2-2zm0 2.5h-2V3h2v1zM23.5 1.5h-4v7h4v-1.5h-2V6h2V4.5h-2V3h2V1.5z" fill="#00B900"/>
    </svg>
  </div>
);

export default function FloatingActionButtons() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024); // lg breakpoint
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleLineConsult = () => {
    // LINE 상담 링크
    window.open('https://lin.ee/lHqwKut', '_blank', 'noopener,noreferrer');
  };

  const handleRegister = () => {
    // sessionId를 포함하여 회원가입 페이지로 이동
    const sessionId = sessionStorage.getItem('visitor_session_id') || '';
    const url = sessionId 
      ? `https://snstomo.co.jp/?sid=${encodeURIComponent(sessionId)}`
      : 'https://snstomo.co.jp/';
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleLogin = () => {
    // sessionId를 포함하여 로그인 페이지로 이동
    const sessionId = sessionStorage.getItem('visitor_session_id') || '';
    const url = sessionId 
      ? `https://snstomo.co.jp/#signin?sid=${encodeURIComponent(sessionId)}`
      : 'https://snstomo.co.jp/#signin';
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  if (isMobile) {
    // 모바일 버전 - 하단 고정 바
    return (
      <nav 
        className="fixed bottom-0 left-0 right-0 z-[100] bg-white/95 backdrop-blur-md border-t border-gray-200/50 px-3 py-2"
        role="navigation"
        aria-label="クイックアクションボタン"
      >
        <div className="flex items-stretch justify-between gap-2 max-w-sm mx-auto">
          {/* LINE 상담 버튼 */}
          <button
            onClick={handleLineConsult}
            className="flex-1 flex flex-col items-center justify-center bg-gradient-to-br from-green-50 to-green-100 hover:from-green-100 hover:to-green-200 focus:from-green-100 focus:to-green-200 border border-green-200 hover:border-green-300 focus:border-green-300 rounded-xl py-2 px-2 transition-all duration-300 group active:scale-95 h-16 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
            aria-label="LINE公式アカウントで1対1相談を開始（新しいタブで開きます）"
            type="button"
          >
            <div className="w-12 h-5 bg-green-600 rounded-lg flex items-center justify-center mb-1 group-hover:scale-110 group-focus:scale-110 transition-transform duration-300">
              <span className="text-white font-bold text-[10px] leading-none tracking-wider" aria-hidden="true">LINE</span>
            </div>
            <span className="text-[10px] font-medium text-green-700 leading-tight">1:1相談</span>
          </button>

          {/* 회원가입 버튼 */}
          <button
            onClick={handleRegister}
            className="flex-1 flex flex-col items-center justify-center bg-gradient-to-br from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 focus:from-blue-600 focus:to-cyan-600 text-white rounded-xl py-2 px-2 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 focus:shadow-blue-500/30 transition-all duration-300 group hover:scale-105 focus:scale-105 active:scale-95 h-16 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            aria-label="無料会員登録ページを新しいタブで開く"
            type="button"
          >
            <div className="w-10 h-5 bg-white rounded-lg flex items-center justify-center mb-1 group-hover:scale-110 group-focus:scale-110 transition-transform duration-300">
              <span className="text-blue-600 font-bold text-lg leading-none" aria-hidden="true">+</span>
            </div>
            <span className="text-[10px] font-medium leading-tight">会員登録</span>
          </button>

          {/* 로그인 버튼 */}
          <button
            onClick={handleLogin}
            className="flex-1 flex flex-col items-center justify-center bg-gradient-to-br from-sky-50 to-blue-100 hover:from-sky-100 hover:to-blue-200 focus:from-sky-100 focus:to-blue-200 border border-sky-200 hover:border-sky-300 focus:border-sky-300 rounded-xl py-2 px-2 transition-all duration-300 group active:scale-95 h-16 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
            aria-label="既存会員ログインページを新しいタブで開く"
            type="button"
          >
            <div className="w-10 h-5 bg-sky-500 rounded-lg flex items-center justify-center mb-1 group-hover:scale-110 group-focus:scale-110 transition-transform duration-300">
              <div className="w-3 h-3 bg-white rounded-full" aria-hidden="true"></div>
            </div>
            <span className="text-[10px] font-medium text-sky-700 leading-tight">ログイン</span>
          </button>
        </div>
      </nav>
    );
  }

  // 데스크톱 버전 - 기존 플로팅 방식
  return (
    <aside 
      className="fixed right-4 bottom-4 z-[100] flex flex-col space-y-4 md:right-6 lg:right-8 md:bottom-6 lg:bottom-8"
      role="complementary"
      aria-label="クイックアクションボタン"
    >
      {/* 1:1 LINE 상담 버튼 */}
      <div className="group relative">
        <Button
          onClick={handleLineConsult}
          className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white hover:bg-gray-50 focus:bg-gray-50 shadow-xl hover:shadow-2xl focus:shadow-2xl transition-all duration-300 border-4 border-green-500 hover:border-green-600 focus:border-green-600 hover:scale-110 focus:scale-110 active:scale-95 p-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-4"
          aria-label="LINE公式アカウントで1対1相談を開始（新しいタブで開きます）"
          aria-describedby="line-tooltip"
          type="button"
        >
          <div className="flex flex-col items-center justify-center space-y-1">
            {/* LINE 로고 */}
            <div className="bg-green-600 rounded-md px-1.5 py-0.5 mb-0.5">
              <span className="text-white font-bold text-xs tracking-wider" aria-hidden="true">LINE</span>
            </div>
            {/* 1:1 텍스트 */}
            <span className="text-xs font-medium text-green-600">1:1相談</span>
          </div>
        </Button>
        
        {/* 툴팁 */}
        <div 
          id="line-tooltip"
          className="absolute right-20 md:right-24 top-1/2 -translate-y-1/2 bg-gray-900/95 backdrop-blur-sm text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-all duration-200 pointer-events-none transform group-hover:translate-x-0 group-focus-within:translate-x-0 translate-x-2"
          role="tooltip"
          aria-hidden="true"
        >
          LINE公式アカウント相談
          <div className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-gray-900/95"></div>
        </div>
      </div>

      {/* 회원가입 버튼 */}
      <div className="group relative">
        <Button
          onClick={handleRegister}
          className="min-w-16 h-16 md:min-w-20 md:h-20 px-4 rounded-2xl bg-white hover:bg-gray-50 focus:bg-gray-50 shadow-xl hover:shadow-2xl focus:shadow-2xl transition-all duration-300 border-4 border-blue-500 hover:border-blue-600 focus:border-blue-600 hover:scale-110 focus:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-4"
          aria-label="無料会員登録ページを新しいタブで開く"
          aria-describedby="register-tooltip"
          type="button"
        >
          <div className="flex flex-col items-center justify-center space-y-1">
            <div className="w-5 h-5 rounded-full border-4 border-blue-500 flex items-center justify-center mb-1">
              <span className="text-xs text-blue-500" aria-hidden="true">+</span>
            </div>
            <span className="text-xs font-medium leading-tight text-blue-600">会員<br/>登録</span>
          </div>
        </Button>
        
        {/* 툴팁 */}
        <div 
          id="register-tooltip"
          className="absolute right-20 md:right-24 top-1/2 -translate-y-1/2 bg-gray-900/95 backdrop-blur-sm text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-all duration-200 pointer-events-none transform group-hover:translate-x-0 group-focus-within:translate-x-0 translate-x-2"
          role="tooltip"
          aria-hidden="true"
        >
          無料会員登録はこちら
          <div className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-gray-900/95"></div>
        </div>
      </div>

      {/* 로그인 버튼 */}
      <div className="group relative">
        <Button
          onClick={handleLogin}
          className="min-w-16 h-16 md:min-w-20 md:h-20 px-4 rounded-2xl bg-white hover:bg-gray-50 focus:bg-gray-50 shadow-xl hover:shadow-2xl focus:shadow-2xl transition-all duration-300 border-4 border-sky-500 hover:border-sky-600 focus:border-sky-600 hover:scale-110 focus:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-4"
          aria-label="既存会員ログインページを新しいタブで開く"
          aria-describedby="login-tooltip"
          type="button"
        >
          <div className="flex flex-col items-center justify-center space-y-1">
            <div className="w-5 h-5 rounded-full border-4 border-sky-500 flex items-center justify-center mb-1">
              <div className="w-2 h-2 bg-sky-500 rounded-full" aria-hidden="true"></div>
            </div>
            <span className="text-xs font-medium leading-tight text-sky-600">ログ<br/>イン</span>
          </div>
        </Button>
        
        {/* 툴팁 */}
        <div 
          id="login-tooltip"
          className="absolute right-20 md:right-24 top-1/2 -translate-y-1/2 bg-gray-900/95 backdrop-blur-sm text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-all duration-200 pointer-events-none transform group-hover:translate-x-0 group-focus-within:translate-x-0 translate-x-2"
          role="tooltip"
          aria-hidden="true"
        >
          既存会員ログイン
          <div className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-gray-900/95"></div>
        </div>
      </div>
    </aside>
  );
}