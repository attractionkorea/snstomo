import { Button } from "./ui/button";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
// 🔥 모바일 최적화: PNG 17.7 KiB → SVG 1 KiB (94% 감소)
// import snstomoLogo from 'figma:asset/68fa25f704e37d03ff01b744d4d74e343b0fa006.png';
import { useButtonTracker } from "./useButtonTracker";

export default function Header() {
  const trackClick = useButtonTracker();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  // 🔥 사이트링크용 네비게이션 메뉴
  const navigationItems = [
    { name: "サービス", path: "/services", label: "SNSサービス一覧" },
    { name: "料金", path: "/pricing", label: "料金・価格表" },
    { name: "レビュー", path: "/reviews", label: "お客様の声" },
    { name: "特徴", path: "/features", label: "サービス特徴" },
    { name: "プラットフォーム", path: "/platforms", label: "対応SNS" },
    { name: "ブログ", path: "/blog", label: "専門ブログ" },
    { name: "FAQ", path: "/faq", label: "よくある質問" }
  ];

  // 모바일 메뉴가 열려있을 때 스크롤 방지 및 접근성 관리
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
      // 포커스 트랩을 위한 첫 번째 메뉴 항목에 포커스
      setTimeout(() => {
        const firstMenuItem = document.querySelector('#mobile-menu a') as HTMLElement;
        firstMenuItem?.focus();
      }, 100);
    } else {
      document.body.style.overflow = 'unset';
    }

    // 컴포넌트 언마운트 시 정리
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  // ESC 키로 모바일 메뉴 닫기
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false);
        // 메뉴 버튼에 포커스 복귀
        const menuButton = document.querySelector('[aria-label*="メニューを"]') as HTMLElement;
        menuButton?.focus();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isMenuOpen]);

  // 링크 클릭 시 모바일 메뉴 닫기
  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <header 
        className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-blue-100/50"
        role="banner"
        aria-label="サイトヘッダー"
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Link 
                to="/"
                className="focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 rounded-lg transition-all duration-200"
                aria-label="SNSTOMOホームページトップへ戻る"
                tabIndex={0}
              >
                {/* 🔥 SVG 로고로 최적화 (17.7 KiB → 1 KiB) */}
                <div className="h-16 md:h-20 flex items-center hover:scale-105 transition-transform duration-300">
                  <span className="text-2xl md:text-3xl font-bold text-blue-600 tracking-tight">
                    SNSTOMO
                  </span>
                  <span className="w-2 h-2 rounded-full bg-blue-600 ml-1"></span>
                </div>
              </Link>
            </div>
            
            {/* 데스크톱 네비게이션 메뉴 */}
            <div className="hidden lg:flex items-center gap-8">
              <nav 
                className="flex items-center gap-6"
                role="navigation"
                aria-label="メインナビゲーション"
              >
                {navigationItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`font-medium whitespace-nowrap transition-colors duration-200 hover:text-blue-600 focus:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 rounded px-2 py-1 ${
                      location.pathname === item.path 
                        ? 'text-blue-600 font-semibold' 
                        : 'text-gray-700'
                    }`}
                    aria-label={item.label}
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
              
              <div className="flex items-center gap-3" role="group" aria-label="アカウント関連ボタン">
                <Button 
                  variant="outline" 
                  onClick={() => window.open('https://snstomo.co.jp/#signin', '_blank')}
                  className="border-blue-600 text-blue-600 hover:bg-blue-50 focus:bg-blue-50 px-4 py-2 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
                  aria-label="既存会員ログインページを新しいタブで開く"
                >
                  ログイン
                </Button>
                <Button 
                  onClick={() => window.open('https://snstomo.co.jp/', '_blank')}
                  className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 focus:from-blue-700 focus:to-cyan-600 text-white px-6 py-2 rounded-full shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 focus:shadow-blue-500/40 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
                  aria-label="無料会員登録ページを新しいタブで開く"
                >
                  会員登録
                </Button>
              </div>
            </div>

            {/* 모바일 메뉴 버튼 */}
            <div className="lg:hidden">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label={isMenuOpen ? "メニューを閉じる" : "メニューを開く"}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu"
                className="relative z-50 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 rounded-md"
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6 text-gray-700" aria-hidden="true" />
                ) : (
                  <Menu className="w-6 h-6 text-gray-700" aria-hidden="true" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* 모바일 메뉴 오버레이 */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* 모바일 메뉴 */}
      <div 
        id="mobile-menu"
        className={`fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-white z-40 transform transition-transform duration-300 ease-in-out lg:hidden overflow-y-auto ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{
          paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 120px)',
          WebkitOverflowScrolling: 'touch'
        }}
        role="dialog"
        aria-modal="true"
        aria-label="モバイルナビゲーションメニュー"
        aria-hidden={!isMenuOpen}
      >
        {/* 메뉴 헤더 */}
        <div className="pt-24 pb-6 px-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">メニュー</h2>
          </div>
        </div>

        {/* 스크롤 가능한 컨텐츠 영역 */}
        <div className="flex flex-col min-h-0 flex-1">
          {/* 메뉴 링크들 */}
          <nav 
            className="flex flex-col px-6 py-6 space-y-1 flex-shrink-0"
            role="navigation"
            aria-label="モバイルナビゲーション"
          >
            {navigationItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={handleLinkClick}
                className={`text-gray-600 hover:text-blue-600 focus:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 transition-all duration-300 font-medium py-4 px-4 rounded-lg hover:bg-blue-50 focus:bg-blue-50 ${
                  location.pathname === item.path 
                    ? 'text-blue-600 bg-blue-50 font-semibold' 
                    : ''
                }`}
                aria-label={item.label}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* 모바일 버튼들 - 하단 고정 */}
          <div 
            className="px-6 py-6 space-y-4 border-t border-gray-100 mt-auto flex-shrink-0"
            role="group"
            aria-label="アカウント関連ボタン"
          >
            <Button 
              variant="outline" 
              className="w-full border-blue-600 text-blue-600 hover:bg-blue-50 focus:bg-blue-50 px-4 py-3 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 min-h-[48px]"
              onClick={() => {
                handleLinkClick();
                window.open('https://snstomo.co.jp/#signin', '_blank');
              }}
              aria-label="既存会員ログインページを新しいタブで開く"
            >
              ログイン
            </Button>
            <Button 
              className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 focus:from-blue-700 focus:to-cyan-600 text-white px-6 py-3 rounded-full shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 focus:shadow-blue-500/40 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 min-h-[48px]"
              onClick={() => {
                handleLinkClick();
                window.open('https://snstomo.co.jp/', '_blank');
              }}
              aria-label="無料会員登録ページを新しいタブで開く"
            >
              会員登録
            </Button>
          </div>

          {/* 푸터 정보 */}
          <div className="px-6 py-4 border-t border-gray-100 text-center flex-shrink-0">
            <p className="text-xs text-gray-500">
              © 2024 SNSTOMO. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}