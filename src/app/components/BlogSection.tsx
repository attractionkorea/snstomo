import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface BlogSectionProps {
  onBlogClick: (postId: number) => void;
}

export default function BlogSection({ onBlogClick }: BlogSectionProps) {
  const blogPosts = [
    {
      id: 1,
      title: "インスタグラムフォロワー買うならSNSTOMO！3年間BAN実績0の安全性",
      excerpt: "インスタフォロワー購入で最も心配なBAN問題。SNSTOMOでインスタグラムフォロワー買うと、なぜ3年間で10,000件以上の取引でBAN実績0件なのか？フォロワー買うサービスの中でも圧倒的な安全性の秘密を詳しく解説します。",
      image: "https://images.unsplash.com/photo-1656164631668-8673eab87b84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMG1hcmtldGluZyUyMHN0cmF0ZWd5fGVufDF8fHx8MTc1NzI2MTU0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "フォロワー購入ガイド",
      readTime: "8分で読める",
      publishDate: "2024年12月18日",
      tags: ["インスタフォロワー購入", "フォロワー買う", "BAN対策", "安全性"],
      author: "SNSTOMOセキュリティチーム"
    },
    {
      id: 2,
      title: "インスタフォロワー買うと売上312%UP！SNSTOMO成功事例",
      excerpt: "インスタグラムフォロワー購入で売上が劇的UP！SNSTOMOでフォロワー購入したクライアントの売上が平均312%も伸びる理由とは？インスタフォロワー買うなら実績豊富なSNSTOMO。300社の成果データを大公開します。",
      image: "https://images.unsplash.com/photo-1643239120053-f2560e990141?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnN0YWdyYW0lMjBncm93dGglMjBzdWNjZXNzfGVufDF8fHx8MTc1NzMwNzA2OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "フォロワー購入成功事例",
      readTime: "6分で読める",
      publishDate: "2024年12月15日",
      tags: ["インスタグラムフォロワー買う", "フォロワー購入", "売上向上", "成功事例"],
      author: "SNSTOMOビジネス分析部"
    },
    {
      id: 3,
      title: "フォロワー買うとエンゲージメント率4.8%達成！SNSTOMO品質の秘密",
      excerpt: "他社でフォロワー購入すると率が下がるのに、SNSTOMOでインスタフォロワー買うと逆に上がる理由とは？インスタグラムフォロワー購入で最高品質を誇る実在日本人フォロワーの「自然なエンゲージメント向上システム」を完全解説。",
      image: "https://images.unsplash.com/photo-1622782914767-404fb9ab3f57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMGVuZ2FnZW1lbnR8ZW58MXx8fHwxNzU3MzA3MDczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "フォロワー購入品質",
      readTime: "10分で読める",
      publishDate: "2024年12月12日",
      tags: ["インスタフォロワー購入", "フォロワー買う", "エンゲージメント", "高品質"],
      author: "SNSTOMOエンゲージメント専門家"
    },
    {
      id: 4,
      title: "YouTubeチャンネル登録者1万人達成までのロードマップ",
      excerpt: "0から1万人までの具体的な成長戦略を段階別に解説。登録者購入と自然成長を組み合わせた効果的なアプローチ方法をご紹介。",
      image: "https://images.unsplash.com/photo-1669666450500-653e6b8eba74?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3V0dWJlJTIwY3JlYXRvciUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NTcyMTU4OTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "YouTube攻略",
      readTime: "12分で読める",
      publishDate: "2024年12月10日",
      tags: ["YouTube", "登録者増加", "チャンネル成長", "動画戦略"],
      author: "YouTubeコンサルタント佐藤"
    },
    {
      id: 5,
      title: "インフルエンサーマーケティングで月収100万円を実現した方法",
      excerpt: "SNSフォロワーをマネタイズして安定収入を得る実践的な方法。企業とのタイアップから自社商品販売まで、収益化の全てを公開。",
      image: "https://images.unsplash.com/photo-1562577308-9e66f0c65ce5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmZsdWVuY2VyJTIwbWFya2V0aW5nJTIwc3VjY2Vzc3xlbnwxfHx8fDE3NTczMDcwNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "マネタイズ",
      readTime: "15分で読める",
      publishDate: "2024年12月8日",
      tags: ["インフルエンサー", "マネタイズ", "収益化", "タイアップ"],
      author: "インフルエンサー鈴木"
    },
    {
      id: 6,
      title: "TikTokアルゴリズムを攻略してバイラル動画を作る秘訣",
      excerpt: "TikTokで確実にバイラルする動画制作のコツとアルゴリズム攻略法。フォロワー購入と組み合わせて爆発的な成長を実現する方法。",
      image: "https://images.unsplash.com/photo-1730382624709-81e52dd294d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGdyb3d0aCUyMGNoYXJ0fGVufDF8fHx8MTc1NzIxNDc1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "TikTok攻略",
      readTime: "9分で読める",
      publishDate: "2024年12月5日",
      tags: ["TikTok", "バイラル", "アルゴリズム", "動画制作"],
      author: "TikToker田村"
    }
  ];

  const handleBlogClick = (postId: number) => {
    // 블로그 포스트를 내부에서 열기
    onBlogClick(postId);
  };

  const handleViewAllBlogs = () => {
    // 전체 블로그 목록을 스크롤로 보여주기
    document.getElementById('blog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="blog" className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative scroll-mt-48" itemScope itemType="https://schema.org/Blog">
      {/* 배경 장식 요소 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-40 h-40 bg-blue-100 rounded-full opacity-30 blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-20 w-60 h-60 bg-indigo-100 rounded-full opacity-30 blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2 text-blue-600 border-blue-200 bg-blue-50">
            📚 SNSマーケティングブログ
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            インスタ フォロワー購入おすすめ！フォロワー買うならSNSTOMO
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            インスタグラムフォロワー購入からマネタイズまで、フォロワー買うサービスで成功するための実践的なノウハウをお届けします。
            インスタフォロワー購入の専門家による信頼性の高い情報で、あなたのフォロワー購入戦略をレベルアップ。
          </p>
        </div>

        {/* 注目記事 (最初 2개 記事) */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
            <span className="mr-3">🔥</span>
            注目記事
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {blogPosts.slice(0, 2).map((post) => (
              <Card 
                key={post.id} 
                className="group cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105 border-0 bg-white/80 backdrop-blur-sm overflow-hidden"
                onClick={() => handleBlogClick(post.id)}
                itemScope 
                itemType="https://schema.org/BlogPosting"
              >
                <div className="relative overflow-hidden">
                  <ImageWithFallback
                    src={post.image}
                    alt={`${post.title} - SNSマーケティング記事サムネイル`}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                    loading="lazy"
                    itemProp="image"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-blue-600 text-white">
                      {post.category}
                    </Badge>
                  </div>
                </div>
                
                <CardHeader className="pb-4">
                  <h4 
                    className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300 line-clamp-2"
                    itemProp="headline"
                  >
                    {post.title}
                  </h4>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span itemProp="datePublished">{post.publishDate}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                    <span>•</span>
                    <span itemProp="author">{post.author}</span>
                  </div>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <p 
                    className="text-gray-600 leading-relaxed line-clamp-3"
                    itemProp="description"
                  >
                    {post.excerpt}
                  </p>
                </CardContent>
                
                <CardFooter className="pt-4 flex flex-wrap gap-2">
                  {post.tags.map((tag, index) => (
                    <Badge 
                      key={index} 
                      variant="outline" 
                      className="text-xs px-2 py-1 text-blue-600 border-blue-200 hover:bg-blue-50"
                    >
                      #{tag}
                    </Badge>
                  ))}
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>

        {/* 最近の記事 */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
            <span className="mr-3">📝</span>
            最新記事
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {blogPosts.slice(2).map((post) => (
              <Card 
                key={post.id} 
                className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-105 border-0 bg-white/70 backdrop-blur-sm overflow-hidden"
                onClick={() => handleBlogClick(post.id)}
                itemScope 
                itemType="https://schema.org/BlogPosting"
              >
                <div className="relative overflow-hidden">
                  <ImageWithFallback
                    src={post.image}
                    alt={`${post.title} - SNSマーケティング記事サムネイル`}
                    className="w-full h-32 object-cover transition-transform duration-300 group-hover:scale-110"
                    loading="lazy"
                    itemProp="image"
                  />
                  <div className="absolute top-2 left-2">
                    <Badge 
                      variant="outline" 
                      className="text-xs bg-white/90 text-blue-600 border-blue-200"
                    >
                      {post.category}
                    </Badge>
                  </div>
                </div>
                
                <CardHeader className="pb-2">
                  <h4 
                    className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300 line-clamp-2 text-sm leading-tight"
                    itemProp="headline"
                  >
                    {post.title}
                  </h4>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span itemProp="datePublished">{post.publishDate}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <p 
                    className="text-gray-600 text-sm leading-relaxed line-clamp-2"
                    itemProp="description"
                  >
                    {post.excerpt}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* 전체 블로그 보기 버튼 */}
        <div className="text-center">
          <Button
            onClick={handleViewAllBlogs}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <span className="mr-2">📖</span>
            ブログ記事をもっと見る
          </Button>
          <p className="text-sm text-gray-500 mt-4">
            SNSマーケティングの最新情報を定期的に更新中
          </p>
        </div>
      </div>

      {/* Schema.org Structured Data for Blog */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Blog",
          "name": "SNSTOMO SNSマーケティングブログ",
          "description": "フォロワー増加からマネタイズまで、SNSで成功するための実践的なノウハウと最新トレンドをお届け",
          "url": "https://snstomojapan.co.jp/blog",
          "publisher": {
            "@type": "Organization",
            "name": "株式会社Qlix",
            "logo": {
              "@type": "ImageObject",
              "url": "https://snstomojapan.co.jp/images/logo.png"
            }
          },
          "blogPost": blogPosts.map(post => ({
            "@type": "BlogPosting",
            "headline": post.title,
            "description": post.excerpt,
            "datePublished": "2024-12-19",
            "author": {
              "@type": "Person",
              "name": post.author
            },
            "image": post.image,
            "url": `https://snstomojapan.co.jp/blog/${post.id}`,
            "keywords": post.tags.join(", ")
          }))
        })
      }} />
    </section>
  );
}