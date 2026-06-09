import BlogPost1 from "./blog-posts/BlogPost1";
import BlogPost2 from "./blog-posts/BlogPost2";
import BlogPost3 from "./blog-posts/BlogPost3";

interface BlogViewerProps {
  postId: number;
  onBack: () => void;
}

export default function BlogViewer({ postId, onBack }: BlogViewerProps) {
  const renderBlogPost = () => {
    switch (postId) {
      case 1:
        return <BlogPost1 onBack={onBack} />;
      case 2:
        return <BlogPost2 onBack={onBack} />;
      case 3:
        return <BlogPost3 onBack={onBack} />;
      case 4:
        return (
          <div className="min-h-screen bg-gradient-to-br from-slate-50 via-red-50 to-pink-50 flex items-center justify-center pt-24">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">準備中</h1>
              <p className="text-gray-600 mb-8">この記事は現在執筆中です。しばらくお待ちください。</p>
              <button
                onClick={onBack}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
              >
                ブログ一覧に戻る
              </button>
            </div>
          </div>
        );
      case 5:
        return (
          <div className="min-h-screen bg-gradient-to-br from-slate-50 via-yellow-50 to-orange-50 flex items-center justify-center pt-24">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">準備中</h1>
              <p className="text-gray-600 mb-8">この記事は現在執筆中です。しばらくお待ちください。</p>
              <button
                onClick={onBack}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
              >
                ブログ一覧に戻る
              </button>
            </div>
          </div>
        );
      case 6:
        return (
          <div className="min-h-screen bg-gradient-to-br from-slate-50 via-pink-50 to-purple-50 flex items-center justify-center pt-24">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">準備中</h1>
              <p className="text-gray-600 mb-8">この記事は現在執筆中です。しばらくお待ちください。</p>
              <button
                onClick={onBack}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
              >
                ブログ一覧に戻る
              </button>
            </div>
          </div>
        );
      default:
        return (
          <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 flex items-center justify-center pt-24">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">記事が見つかりません</h1>
              <p className="text-gray-600 mb-8">指定された記事は存在しません。</p>
              <button
                onClick={onBack}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
              >
                ブログ一覧に戻る
              </button>
            </div>
          </div>
        );
    }
  };

  return renderBlogPost();
}