import { Separator } from "./ui/separator";
import snstomoLogo from 'figma:asset/68fa25f704e37d03ff01b744d4d74e343b0fa006.png';
import PrivacyPolicyDialog from './PrivacyPolicyDialog';
import SpecificTradeDialog from './SpecificTradeDialog';
import { useState } from 'react';
import { Link } from "react-router-dom";
import { Settings } from "lucide-react";

export default function Footer() {
  const [isPrivacyDialogOpen, setIsPrivacyDialogOpen] = useState(false);
  const [isSpecificTradeDialogOpen, setIsSpecificTradeDialogOpen] = useState(false);

  const getCurrentTime = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    return `${year}/${month}/${day} ${hours}:${minutes}`;
  };

  return (
    <footer className="bg-gradient-to-b from-slate-900 to-gray-900 text-gray-300 relative overflow-hidden pb-20 lg:pb-0">

      
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/8 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 py-16 relative">
        {/* Logo */}
        <div className="text-center mb-12">
          <div className="inline-block bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <img 
              src={snstomoLogo} 
              alt="SNSTOMO - 日본最安値Instagram・YouTube・TikTokフォロワー購入・増加サービス公式ロゴ" 
              className="h-12 w-auto"
              loading="lazy"
            />
          </div>
        </div>

        {/* Company Information */}
        <div className="bg-gradient-to-r from-blue-600/10 to-cyan-500/10 backdrop-blur-sm rounded-2xl p-8 mb-12 border border-white/10">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Left Column */}
              <div className="space-y-4">
                <div>
                  <h4 className="text-white font-bold mb-2">会社名</h4>
                  <p className="text-gray-300">株式会社Qlix</p>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-2">所在地</h4>
                  <p className="text-gray-300">
                    〒105-0004 東京都港区新橋四丁目14番1<br />
                    新橋AUN BLDG 4階
                  </p>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-2">営業時間</h4>
                  <p className="text-gray-300">平日09:30 - 18:30 (土日祝日は除く)</p>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                <div className="space-y-3">
                  <button 
                    onClick={() => setIsPrivacyDialogOpen(true)}
                    className="block text-blue-400 hover:text-blue-300 transition-colors font-medium text-left"
                  >
                    プライバシーポリシー
                  </button>
                  <button 
                    onClick={() => setIsSpecificTradeDialogOpen(true)}
                    className="block text-blue-400 hover:text-blue-300 transition-colors font-medium text-left"
                  >
                    特定商取引に関する表記
                  </button>
                </div>
                
                {/* Service Status */}
                <div className="mt-8 p-4 bg-green-600/20 rounded-xl border border-green-500/30">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-green-300 font-bold">サービスリアルタイム感知中</span>
                  </div>
                  <div className="text-sm text-green-200 mt-2">
                    [確認時間] {getCurrentTime()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator className="bg-white/10 mb-8" />

        {/* Copyright */}
        <div className="text-center space-y-3">
          <div className="text-gray-400 text-sm">
            © 2024 株式会社Qlix All rights reserved.
          </div>
          
          {/* 관리자 메뉴 링크 */}
          <div>
            <Link 
              to="/admin"
              className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-400 transition-colors opacity-60 hover:opacity-100"
            >
              <Settings className="w-3 h-3" />
              <span>管理</span>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Privacy Policy Dialog */}
      <PrivacyPolicyDialog 
        open={isPrivacyDialogOpen}
        onOpenChange={setIsPrivacyDialogOpen}
      />
      
      {/* Specific Trade Dialog */}
      <SpecificTradeDialog 
        open={isSpecificTradeDialogOpen}
        onOpenChange={setIsSpecificTradeDialogOpen}
      />
    </footer>
  );
}