import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Sparkles, ChefHat, Palette, Building2, Camera, Zap, Play, Music, Users } from "lucide-react";
import tanakaMisakiAvatar from 'figma:asset/af8861a1119c90d9a17fbdd04c943d40d590bc45.png';
import takahashiSakikoAvatar from 'figma:asset/17e64fdde70f9e8300d32c1defaedb50634fc321.png';
import kabushikigaishaABCAvatar from 'figma:asset/87ec5413c391cb2d7019ed7d0ac2192fcec28b98.png';
import yamadaHanakoAvatar from 'figma:asset/6462699dbc3f716ab9b19fabdc87aef80f886f3b.png';
import suzukiTaroAvatar from 'figma:asset/4657eb15a265042a6033151a55f0dee6b9fe830e.png';
import satoKentaAvatar from 'figma:asset/408c802b1893ed585801f4de82b019fd6fe35e32.png';

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "田中美咲",
      role: "ファッションインフルエンサー",
      content: "3ヶ月で50K→250Kのフォロワー爆増！エンゲージメント率も8%→15%にアップ。収益も月200万円増加しました。",
      icon: Sparkles,
      avatarImage: tanakaMisakiAvatar,
      platformIcon: "📷",
      platformName: "Instagram",
      platformColor: "from-pink-500 to-orange-500",
      gradientFrom: "from-pink-500",
      gradientTo: "to-purple-600",
      followers: "50K→250K",
      category: "ファッション",
      rating: 5,
      growth: "+400%",
      verified: true
    },
    {
      name: "佐藤健太",
      role: "料理研究家",
      content: "最適化された投稿タイミングでリーチが10倍に。レシピ本の売上も激増しています！",
      icon: ChefHat,
      avatarImage: satoKentaAvatar,
      platformIcon: "▶️",
      platformName: "YouTube",
      platformColor: "from-red-500 to-red-600",
      gradientFrom: "from-orange-500",
      gradientTo: "to-red-500",
      followers: "12K→89K",
      category: "料理・グルメ",
      rating: 5,
      growth: "+641%",
      verified: true
    },
    {
      name: "高橋咲子",
      role: "美容系YouTuber",
      content: "他社で失敗後の挑戦でしたが、質の高いフォロワーが増加。案件単価が3倍になりました。",
      icon: Palette,
      avatarImage: takahashiSakikoAvatar,
      platformIcon: "▶️",
      platformName: "YouTube",
      platformColor: "from-red-500 to-red-600",
      gradientFrom: "from-rose-400",
      gradientTo: "to-pink-500",
      followers: "25K→120K",
      category: "美容・コスメ",
      rating: 5,
      growth: "+380%",
      verified: true
    },
    {
      name: "株式会社ABC",
      role: "アパレルブランド",
      content: "企業アカウント運用で8K→45Kに成長。Instagram経由の売上が月1000万円を突破！",
      icon: Building2,
      avatarImage: kabushikigaishaABCAvatar,
      platformIcon: "📷",
      platformName: "Instagram",
      platformColor: "from-pink-500 to-orange-500",
      gradientFrom: "from-blue-600",
      gradientTo: "to-cyan-400",
      followers: "8K→45K",
      category: "アパレル",
      rating: 5,
      growth: "+462%",
      verified: false
    },
    {
      name: "山田花子",
      role: "ライフスタイルブロガー",
      content: "日本人フォロワー中心の成長で、コメント・DM反応率が劇的改善。質の違いを実感しています。",
      icon: Camera,
      avatarImage: yamadaHanakoAvatar,
      platformIcon: "🎵",
      platformName: "TikTok",
      platformColor: "from-black to-pink-500",
      gradientFrom: "from-emerald-400",
      gradientTo: "to-teal-500",
      followers: "18K→75K",
      category: "ライフスタイル",
      rating: 5,
      growth: "+316%",
      verified: true
    },
    {
      name: "鈴木太郎",
      role: "フィットネストレーナー",
      content: "段階的な成長でアカウント健全性をキープ。パーソナル指導の予約が3ヶ月先まで満員です。",
      icon: Zap,
      avatarImage: suzukiTaroAvatar,
      platformIcon: "✕",
      platformName: "X(Twitter)",
      platformColor: "from-gray-900 to-gray-700",
      gradientFrom: "from-green-500",
      gradientTo: "to-emerald-600",
      followers: "15K→68K",
      category: "フィットネス",
      rating: 5,
      growth: "+353%",
      verified: true
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white to-blue-50 relative overflow-hidden">

      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-cyan-500/8 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative">
        <div className="text-center mb-20">
          <Badge className="mb-6 px-4 py-2 bg-blue-50 text-blue-700 border-blue-200">
            💎 Success Stories
          </Badge>
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
            フォロワー購入で
            <span className="bg-gradient-to-r from-blue-600 to-cyan-400 bg-clip-text text-transparent">
              驚異的な成長実績
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            15,000人以上のクリエイター・企業が実現した、圧倒的な成果
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="group relative overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white/90 backdrop-blur-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-cyan-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <CardContent className="p-8 relative">
                {/* Header with avatar and verification */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center">
                    <Avatar className="w-14 h-14 mr-4 ring-2 ring-blue-100 group-hover:ring-blue-200 transition-all duration-300">
                      <AvatarImage src={testimonial.avatarImage} alt={`${testimonial.name} - ${testimonial.role} - SNSフォロワー増加成功事例`} className="object-cover" loading="lazy" />
                      <AvatarFallback className={`bg-gradient-to-br ${testimonial.gradientFrom} ${testimonial.gradientTo} text-white font-bold flex items-center justify-center relative overflow-hidden`}>
                        <div className="absolute inset-0 bg-white/20 backdrop-blur-sm"></div>
                        <testimonial.icon className="w-7 h-7 relative z-10" />
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-gray-900">{testimonial.name}</span>
                        <div className={`w-6 h-6 rounded-full bg-gradient-to-r ${testimonial.platformColor} flex items-center justify-center text-white text-xs font-bold shadow-sm`} title={testimonial.platformName}>
                          {testimonial.platformIcon}
                        </div>
                        {testimonial.verified && (
                          <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        )}
                      </div>
                      <div className="text-sm font-medium text-gray-600">{testimonial.role}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-black text-green-600">{testimonial.growth}</div>
                    <div className="text-xs text-gray-500">成長率</div>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                
                {/* Content */}
                <blockquote className="text-gray-700 mb-6 leading-relaxed font-medium">
                  "{testimonial.content}"
                </blockquote>
                
                {/* Stats */}
                <div className="flex justify-between items-center pt-6 border-t border-gray-100">
                  <div>
                    <div className="text-lg font-black text-blue-600">{testimonial.followers}</div>
                    <div className="text-xs text-gray-500 font-medium">フォロワー数</div>
                  </div>
                  <Badge className="bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 border-0">
                    {testimonial.category}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom stats */}
        <div className="relative">
          <div className="bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 rounded-3xl p-12 text-white overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/95 to-cyan-500/95"></div>
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-white/10 rounded-full blur-xl"></div>
            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-white/10 rounded-full blur-xl"></div>
            
            <div className="relative text-center mb-12">
              <h3 className="text-3xl md:text-5xl font-black mb-4">
                数字で証明される信頼
              </h3>
              <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                業界トップクラスの実績と満足度
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative">
              <div className="text-center group">
                <div className="text-4xl md:text-6xl font-black mb-2 group-hover:scale-110 transition-transform duration-300">
                  90%
                </div>
                <div className="text-blue-100 font-medium">顧客満足度</div>
                <div className="text-sm text-blue-200 mt-1">15,000人調査</div>
              </div>
              <div className="text-center group">
                <div className="text-4xl md:text-6xl font-black mb-2 group-hover:scale-110 transition-transform duration-300">
                  365%
                </div>
                <div className="text-blue-100 font-medium">平均成長率</div>
                <div className="text-sm text-blue-200 mt-1">3ヶ月平均</div>
              </div>
              <div className="text-center group">
                <div className="text-4xl md:text-6xl font-black mb-2 group-hover:scale-110 transition-transform duration-300">
                  87%
                </div>
                <div className="text-blue-100 font-medium">継続利用率</div>
                <div className="text-sm text-blue-200 mt-1">初回利用後</div>
              </div>
              <div className="text-center group">
                <div className="text-4xl md:text-6xl font-black mb-2 group-hover:scale-110 transition-transform duration-300">
                  0
                </div>
                <div className="text-blue-100 font-medium">アカウントBAN</div>
                <div className="text-sm text-blue-200 mt-1">100%安全保証</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}