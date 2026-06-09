import { Badge } from "./ui/badge";
import { CreditCard, Smartphone, Building2, Shield } from "lucide-react";

// 🔥 모바일 최적화: 모든 이미지 제거 (21.5 KiB 절감)
// PNG 로고 → 텍스트/CSS로 완전 대체

export default function PaymentMethodsSection() {
  const paymentMethods = [
    {
      category: "クレジットカード",
      description: "主要ブランド対応",
      methods: [
        { 
          name: "Visa", 
          logo: (
            <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded flex items-center justify-center">
              <span className="text-white text-xs font-bold italic">VISA</span>
            </div>
          )
        },
        { 
          name: "Mastercard", 
          logo: (
            <div className="w-12 h-8 bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 rounded flex items-center justify-center">
              <span className="text-white text-[10px] font-bold">MC</span>
            </div>
          )
        },
        { 
          name: "JCB", 
          logo: (
            <div className="w-12 h-8 bg-gradient-to-r from-blue-700 to-green-600 rounded flex items-center justify-center">
              <span className="text-white text-xs font-bold">JCB</span>
            </div>
          )
        },
        { 
          name: "American Express", 
          logo: (
            <div className="w-12 h-8 bg-blue-700 rounded flex items-center justify-center" aria-label="American Express対応">
              <span className="text-white text-[10px] font-bold tracking-tight">AMEX</span>
            </div>
          )
        }
      ],
      icon: CreditCard,
      gradient: "from-blue-600 to-cyan-500",
      bgGradient: "from-blue-50 to-cyan-50"
    },
    {
      category: "デジタル決済",
      description: "スマート決済対応",
      methods: [
        { 
          name: "PayPay", 
          logo: (
            <div className="w-12 h-8 bg-gradient-to-r from-red-600 to-red-500 rounded flex items-center justify-center">
              <span className="text-white text-[10px] font-black">PayPay</span>
            </div>
          )
        },
        { 
          name: "PayPal", 
          logo: (
            <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded flex items-center justify-center">
              <span className="text-white text-[10px] font-black italic">PayPal</span>
            </div>
          )
        },
        { 
          name: "Apple Pay", 
          logo: (
            <div className="w-12 h-8 bg-black rounded flex items-center justify-center">
              <span className="text-white text-[10px] font-bold">🍎 Pay</span>
            </div>
          )
        }
      ],
      icon: Smartphone,
      gradient: "from-cyan-500 to-blue-500",
      bgGradient: "from-cyan-50 to-blue-50"
    },
    {
      category: "銀行振込",
      description: "国内銀行対応",
      methods: [
        { 
          name: "みずほ銀行", 
          logo: (
            <div className="w-12 h-8 bg-gradient-to-r from-blue-700 to-blue-800 rounded flex items-center justify-center" aria-label="みずほ銀行対応">
              <span className="text-white text-[10px] font-bold tracking-tight">みずほ</span>
            </div>
          )
        },
        { 
          name: "三菱UFJ銀行", 
          logo: (
            <div className="w-12 h-8 bg-red-700 rounded flex items-center justify-center" aria-label="三菱UFJ銀行対応">
              <span className="text-white text-[10px] font-bold">MUFG</span>
            </div>
          )
        },
        { 
          name: "三井住友銀行", 
          logo: (
            <div className="w-12 h-8 bg-green-700 rounded flex items-center justify-center" aria-label="三井住友銀行対応">
              <span className="text-white text-[10px] font-bold">SMBC</span>
            </div>
          )
        },
        { 
          name: "りそな銀行", 
          logo: (
            <div className="w-12 h-8 bg-blue-700 rounded flex items-center justify-center" aria-label="りそな銀行対応">
              <span className="text-white text-[10px] font-bold">りそな</span>
            </div>
          )
        }
      ],
      icon: Building2,
      gradient: "from-indigo-500 to-purple-500",
      bgGradient: "from-indigo-50 to-purple-50"
    }
  ];

  return (
    <section id="payment-methods" className="py-12 bg-gradient-to-b from-slate-50 to-white relative scroll-mt-24">

      
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <Badge className="mb-6 px-4 py-2 bg-blue-50 text-blue-700 border-blue-200">
            <Shield className="w-4 h-4 mr-2" />
            安全・確実な決済システム
          </Badge>
          
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 leading-tight">
            フォロワー購入の
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">豊富な決済方法</span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            クレジットカード、電子マネー、銀行振込など<br/>
            お客様のニーズに合わせた多彩な決済オプションをご用意
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {paymentMethods.map((category, idx) => (
            <div 
              key={idx}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-200"
            >
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${category.gradient} flex items-center justify-center mb-6 shadow-lg`}>
                <category.icon className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-2">{category.category}</h3>
              <p className="text-gray-600 mb-6">{category.description}</p>

              <div className="space-y-3">
                {category.methods.map((method, midx) => (
                  <div 
                    key={midx}
                    className="flex items-center gap-3 p-3 bg-gradient-to-r from-gray-50 to-white rounded-lg hover:shadow-md transition-all duration-200 border border-gray-100"
                  >
                    {method.logo}
                    <span className="text-gray-700 font-medium">{method.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-8 bg-gradient-to-r from-blue-50 via-cyan-50 to-blue-50 rounded-2xl border border-blue-100">
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Shield className="w-6 h-6 text-blue-600" />
            <p className="text-gray-700 text-center">
              <span className="font-bold text-blue-600">SSL暗号化通信</span>により、お客様の決済情報を安全に保護。
              <span className="font-bold">PCI DSS準拠</span>の最高水準セキュリティ
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}