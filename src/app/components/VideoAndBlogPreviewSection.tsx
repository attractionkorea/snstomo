import { useState, useEffect } from "react";
import { Badge } from "./ui/badge";
import { Play, Clock, TrendingUp, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { projectId, publicAnonKey } from "../utils/supabase/info";

interface VideoAndBlogPreviewSectionProps {
  onBlogClick?: (postId: number) => void;
}

export default function VideoAndBlogPreviewSection({ onBlogClick }: VideoAndBlogPreviewSectionProps) {
  const [videoUrl, setVideoUrl] = useState<string>("");
  const [videoLoading, setVideoLoading] = useState(true);

  const serverUrl = `https://${projectId}.supabase.co/functions/v1/make-server-3be37bca`;

  useEffect(() => {
    fetchVideoUrl();
  }, []);

  const fetchVideoUrl = async () => {
    try {
      const response = await fetch(`${serverUrl}/video/current`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        }
      });
      
      const data = await response.json();
      
      if (data.success && data.video?.url) {
        setVideoUrl(data.video.url);
      }
    } catch (error) {
      console.error('Failed to fetch video URL:', error);
    } finally {
      setVideoLoading(false);
    }
  };
  // 블로그 프리뷰 데이터 - SNSTOMO 신뢰성 중심 (BlogSection 이미지 재사용)
  const blogPosts = [
    {
      id: 1,
      title: "Instagram フォロワー購入の安全な方法",
      excerpt: "2024年最新版の安全なフォロワー購入ガイド。BAN実績0件の秘訣を公開します。",
      category: "Instagram",
      readTime: "8分",
      image: "https://images.unsplash.com/photo-1656164631668-8673eab87b84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMG1hcmtldGluZyUyMHN0cmF0ZWd5fGVufDF8fHx8MTc1NzI2MTU0OXww&ixlib=rb-4.1.0&q=80&w=1080",
      trending: true
    },
    {
      id: 2,
      title: "SNSTOMOが安心できる5つの理由",
      excerpt: "BAN実績0件継続中・日本人実在アカウント限定・段階的自然増加で完全安全保証。",
      category: "安心保証",
      readTime: "10分",
      image: "https://images.unsplash.com/photo-1622782914767-404fb9ab3f57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMGVuZ2FnZW1lbnR8ZW58MXx8fHwxNzU3MzA3MDczfDA&ixlib=rb-4.1.0&q=80&w=1080",
      trending: true
    },
    {
      id: 3,
      title: "SNSTOMOの信頼性と安全性保証",
      excerpt: "24時間日本語サポート・30日補填保証・返金制度完備で安心してご利用いただけます。",
      category: "信頼性",
      readTime: "6分",
      image: "https://images.unsplash.com/photo-1643239120053-f2560e990141?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnN0YWdyYW0lMjBncm93dGglMjBzdWNjZXNzfGVufDF8fHx8MTc1NzMwNzA2OHww&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ];

  const handleBlogClick = (postId: number) => {
    console.log('Blog clicked:', postId);
    if (onBlogClick) {
      console.log('Calling onBlogClick with postId:', postId);
      onBlogClick(postId);
    } else {
      console.warn('onBlogClick prop is not provided');
    }
  };

  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-white via-blue-50/30 to-white relative overflow-hidden">
      {/* 배경 장식 */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-20 left-0 w-96 h-96 bg-cyan-100 rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* 섹션 헤더 */}
        <div className="text-center mb-12 md:mb-16">
          <Badge className="mb-4 px-4 py-2 bg-gradient-to-r from-blue-50 to-cyan-50 text-blue-700 border-blue-200">
            <Play className="w-4 h-4 mr-2" />
            SNSマーケティング情報
          </Badge>
          
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 leading-tight">
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              フォロワー購入の実践ノウハウ
            </span>
            を学ぶ
          </h2>
          
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            SNS成長のプロが教える最新戦略とテクニック
          </p>
        </div>

        {/* 메인 콘텐츠 - 2열 레이아웃 */}
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            
            {/* 왼쪽: 영상 */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                {/* 16:9 비율 영상 컨테이너 */}
                <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                  {videoLoading ? (
                    <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center bg-gray-100">
                      <div className="text-center">
                        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                        <p className="text-sm text-gray-500">動画を読み込み中...</p>
                      </div>
                    </div>
                  ) : videoUrl ? (
                    <video
                      key={videoUrl}
                      className="absolute top-0 left-0 w-full h-full object-cover"
                      autoPlay
                      muted
                      loop
                      playsInline
                      aria-label="SNSTOMO SNSマーケティング動画"
                    >
                      <source src={videoUrl} type="video/mp4" />
                      お使いのブラウザは動画タグをサポートしていません。
                    </video>
                  ) : (
                    <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-cyan-50">
                      <div className="text-center px-6">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                          <Play className="w-8 h-8 text-blue-600" />
                        </div>
                        <p className="text-gray-700 mb-2">動画がまだアップロードされていません</p>
                        <p className="text-sm text-gray-500">管理者ページから動画をアップロードしてください</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 오른쪽: 블로그 프리뷰 */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl lg:text-2xl font-bold text-gray-900">
                  最新のSNSマーケティング記事
                </h3>
              </div>

              <div className="space-y-4 lg:space-y-5">
                {blogPosts.map((post) => (
                  <article
                    key={post.id}
                    onClick={() => handleBlogClick(post.id)}
                    className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100 hover:border-blue-200 hover:-translate-y-0.5"
                    role="button"
                    tabIndex={0}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        handleBlogClick(post.id);
                      }
                    }}
                    aria-label={`${post.title}の記事を読む`}
                  >
                    <div className="flex gap-4 p-4">
                      {/* 블로그 이미지 - 왼쪽 작게 */}
                      <div className="relative flex-shrink-0 w-28 h-28 lg:w-32 lg:h-32 rounded-lg overflow-hidden bg-gradient-to-br from-blue-100 to-cyan-100">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          loading="lazy"
                        />
                        {post.trending && (
                          <div className="absolute top-2 right-2">
                            <Badge className="bg-gradient-to-r from-red-500 to-pink-500 text-white border-0 shadow-lg text-[10px] px-1.5 py-0.5">
                              <TrendingUp className="w-2.5 h-2.5 mr-0.5" />
                              人気
                            </Badge>
                          </div>
                        )}
                      </div>

                      {/* 블로그 콘텐츠 - 오른쪽 */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-blue-50 text-blue-700 border-0 text-xs px-2 py-0.5">
                            {post.category}
                          </Badge>
                          <div className="flex items-center gap-1.5 text-xs text-gray-500">
                            <Clock className="w-3 h-3" />
                            <span>{post.readTime}</span>
                          </div>
                        </div>

                        <h4 className="font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
                          {post.title}
                        </h4>

                        <p className="text-sm text-gray-600 leading-relaxed mb-3 line-clamp-2">
                          {post.excerpt}
                        </p>

                        <div className="flex items-center gap-1.5 text-blue-600 font-medium text-sm group-hover:gap-2 transition-all">
                          <span>記事を読む</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* 더보기 버튼 */}
              <div className="pt-2">
                <Button
                  onClick={() => {
                    const blogElement = document.getElementById('blog');
                    if (blogElement) {
                      blogElement.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  variant="outline"
                  size="lg"
                  className="group w-full border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25"
                  aria-label="すべてのブログ記事を見る"
                >
                  <span className="font-bold">すべての記事を見る</span>
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}