import { Link } from "react-router-dom";
import Header from "../Header";
import SEOHead from "../SEOHead";
import Footer from "../Footer";
import { Home, Search, ArrowLeft } from "lucide-react";
import { Button } from "../ui/button";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <SEOHead
        title="404 - ページが見つかりません | SNSTOMO"
        description="お探しのページは見つかりませんでした。URLをご確認いただくか、ホームページからお探しください。"
        canonical="https://snstomo.com/404"
      />
      <Header />
      
      <main className="relative pt-20">
        <div className="container mx-auto px-4 py-20 lg:py-32">
          <div className="max-w-2xl mx-auto text-center">
            {/* 404 大きな数字 */}
            <div className="mb-8">
              <h1 className="text-[120px] lg:text-[180px] leading-none text-blue-600 opacity-20 select-none">
                404
              </h1>
            </div>

            {/* メインメッセージ */}
            <div className="mb-12">
              <h2 className="text-gray-900 mb-4">
                ページが見つかりません
              </h2>
              <p className="text-gray-600 mb-2">
                お探しのページは移動、削除された可能性があります。
              </p>
              <p className="text-sm text-gray-500">
                URLをご確認いただくか、下記のボタンからホームページにお戻りください。
              </p>
            </div>

            {/* アクションボタン */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Link to="/">
                <Button size="lg" className="gap-2 min-w-[200px]">
                  <Home className="w-5 h-5" />
                  ホームに戻る
                </Button>
              </Link>
              
              <Link to="/services">
                <Button variant="outline" size="lg" className="gap-2 min-w-[200px]">
                  <Search className="w-5 h-5" />
                  サービス一覧
                </Button>
              </Link>
            </div>

            {/* 人気ページへのリンク */}
            <div className="border-t border-gray-200 pt-12">
              <h3 className="text-gray-900 mb-6">
                人気のページ
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto">
                <Link 
                  to="/services" 
                  className="p-4 border border-gray-200 rounded-lg hover:border-blue-600 hover:bg-blue-50 transition-all group"
                >
                  <div className="text-blue-600 mb-2 group-hover:scale-110 transition-transform">
                    📱
                  </div>
                  <div className="text-sm text-gray-900 mb-1">
                    サービス一覧
                  </div>
                  <div className="text-xs text-gray-500">
                    14プラットフォーム対応
                  </div>
                </Link>

                <Link 
                  to="/pricing" 
                  className="p-4 border border-gray-200 rounded-lg hover:border-blue-600 hover:bg-blue-50 transition-all group"
                >
                  <div className="text-blue-600 mb-2 group-hover:scale-110 transition-transform">
                    💰
                  </div>
                  <div className="text-sm text-gray-900 mb-1">
                    料金プラン
                  </div>
                  <div className="text-xs text-gray-500">
                    日本最安値¥15から
                  </div>
                </Link>

                <Link 
                  to="/reviews" 
                  className="p-4 border border-gray-200 rounded-lg hover:border-blue-600 hover:bg-blue-50 transition-all group"
                >
                  <div className="text-blue-600 mb-2 group-hover:scale-110 transition-transform">
                    ⭐
                  </div>
                  <div className="text-sm text-gray-900 mb-1">
                    お客様の声
                  </div>
                  <div className="text-xs text-gray-500">
                    平均4.8★ 2,547件
                  </div>
                </Link>

                <Link 
                  to="/faq" 
                  className="p-4 border border-gray-200 rounded-lg hover:border-blue-600 hover:bg-blue-50 transition-all group"
                >
                  <div className="text-blue-600 mb-2 group-hover:scale-110 transition-transform">
                    ❓
                  </div>
                  <div className="text-sm text-gray-900 mb-1">
                    よくある質問
                  </div>
                  <div className="text-xs text-gray-500">
                    FAQ・サポート
                  </div>
                </Link>
              </div>
            </div>

            {/* お問い合わせ */}
            <div className="mt-12 p-6 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-4">
                お困りの場合はお気軽にお問い合わせください
              </p>
              <a 
                href="https://lin.ee/lHqwKut" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors"
              >
                <span>LINEでお問い合わせ</span>
                <ArrowLeft className="w-4 h-4 rotate-180" />
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
