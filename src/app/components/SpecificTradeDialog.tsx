import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";

interface SpecificTradeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function SpecificTradeDialog({ open, onOpenChange }: SpecificTradeDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl h-[80vh] p-0 flex flex-col">
        <DialogHeader className="px-6 py-4 border-b border-gray-200 flex-shrink-0">
          <DialogTitle className="text-2xl font-bold text-gray-900">
            特定商取引に関する表記
          </DialogTitle>
          <DialogDescription className="text-gray-600">
            「特定商取引に関する法律」第11条（通信販売についての広告）に基づく表記
          </DialogDescription>
        </DialogHeader>
        
        <ScrollArea className="flex-1 min-h-0">
          <div className="px-6 py-4 space-y-6 text-gray-700 leading-relaxed">
            
            <div className="space-y-4">
              <p>
                「特定商取引に関する法律」第11条（通信販売についての広告）に基づき以下に明示いたします。
              </p>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">1. サイト名</h3>
              <p>snstomo</p>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">2. 販売事業者名</h3>
              <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                <p><strong>メールアドレス：</strong>
                  <a 
                    href="mailto:help@snstomo.co.jp" 
                    className="text-blue-600 hover:text-blue-800 underline ml-1"
                  >
                    help@snstomo.co.jp
                  </a>
                </p>
                <p><strong>住所：</strong>〒105-0004 東京都港区新橋四丁目14番1　新橋AUN BLDG 4階</p>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">3. 連絡先</h3>
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                <p className="text-yellow-800">
                  (お電話でのお問い合わせは受付しておりません。メールアドレスまたは公式LINEよりお問い合わせください。)
                </p>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">4. 販売価格</h3>
              <p>商品紹介ページをご参照ください。</p>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">5. 代金の支払時期、支払方法</h3>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">支払方法</h4>
                  <ul className="space-y-1 pl-4">
                    <li>• クレジットカード決済（VISA、MASTER、DINERS、JCB、AMEX）</li>
                    <li>• 銀行振り込み</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">代金支払時期</h4>
                  <ul className="space-y-1 pl-4">
                    <li>• <strong>クレジットカード決済：</strong>お申し込み時</li>
                    <li>• <strong>銀行振込：</strong>お申込みより7日以内</li>
                  </ul>
                </div>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">6. サービス提供の時期</h3>
              <p>
                代金決済手続きの完了確認後、直ちにサービス提供を開始します。詳しくは個別の商品ページをごらんください。
              </p>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">7. 返品、返金、キャンセルについて</h3>
              <div className="bg-red-50 border-l-4 border-red-400 p-4">
                <p className="text-red-800">
                  本サイトで提供するサービスについては、商品特性上、購入手続き完了後の返品、返金、キャンセルをお受けいたしません。1ポイントでも使用された場合返品、返金に対するご対応は行いません。
                </p>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">8. 不良品の取り扱い条件</h3>
              <p>商品に問題がある場合は交換での対応となります。</p>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">9. 商品代金以外に必要な料金</h3>
              <p>なし</p>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">10. 申込み有効期限</h3>
              <p>ご注文日を含めて７日間</p>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">11. 販売数量</h3>
              <p>指定はございません。</p>
            </div>

            <div className="pt-8 pb-4">
              <p className="text-sm text-gray-500 text-center">
                最終更新日：2024年12月19日
              </p>
            </div>

          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}