import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { CheckCircle, Copy, ExternalLink, PlayCircle, ArrowRight } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { projectId, publicAnonKey } from "../../utils/supabase/info";
import { useState } from "react";

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-3be37bca`;

export default function QuickStartGuide() {
  const [demoStep, setDemoStep] = useState(0);
  const [isDemoRunning, setIsDemoRunning] = useState(false);

  const copyConversionScript = () => {
    const script = `<!-- SNSTOMO 전환 추적 스크립트 -->
<script>
(function() {
  const affiliateData = localStorage.getItem('snstomo_affiliate');
  const clickId = localStorage.getItem('snstomo_click_id');
  
  if (affiliateData && clickId) {
    const affiliate = JSON.parse(affiliateData);
    const now = new Date();
    const expiry = new Date(affiliate.expiry);
    
    // 영구 추적: 만료 시간 확인 (100년 후까지 유효)
    if (now < expiry) {
      // 🔥 결제 금액 자동 추출 함수
      function extractPaymentAmount() {
        // 1. ID나 클래스로 요소 찾기
        const selectors = [
          '#payment-amount',
          '#order-total',
          '#total-amount',
          '.payment-amount',
          '.order-total',
          '.total-price',
          '[data-payment-amount]',
          '[data-order-total]',
          '[data-total-price]'
        ];
        
        for (const selector of selectors) {
          const element = document.querySelector(selector);
          if (element) {
            const text = element.textContent || element.getAttribute('data-payment-amount') || element.value;
            if (text) {
              // 숫자만 추출 (¥, 円, 콤마 제거)
              const amount = parseInt(text.replace(/[^0-9]/g, ''));
              if (!isNaN(amount) && amount > 0) {
                return amount;
              }
            }
          }
        }
        
        // 2. URL 파라미터에서 찾기
        const urlParams = new URLSearchParams(window.location.search);
        const urlAmount = urlParams.get('amount') || urlParams.get('total') || urlParams.get('price');
        if (urlAmount) {
          const amount = parseInt(urlAmount.replace(/[^0-9]/g, ''));
          if (!isNaN(amount) && amount > 0) {
            return amount;
          }
        }
        
        // 3. window 객체에서 찾기
        if (window.orderAmount) return parseInt(window.orderAmount);
        if (window.paymentAmount) return parseInt(window.paymentAmount);
        if (window.totalAmount) return parseInt(window.totalAmount);
        
        return 0;
      }
      
      const paymentAmount = extractPaymentAmount();
      
      fetch('${API_BASE}/track/conversion', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ${publicAnonKey}'
        },
        body: JSON.stringify({
          clickId: clickId,
          type: 'purchase',
          amount: paymentAmount,
          userId: ''
        })
      }).then(response => response.json())
        .then(data => {
          if (data.success) {
            console.log('✅ 전환 추적 완료 - 금액: ¥' + paymentAmount);
          }
        })
        .catch(error => {
          console.error('전환 추적 오류:', error);
        });
    }
  }
})();
</script>`;
    
    // 🔥 가장 안정적인 복사 방식: textarea + execCommand
    const textArea = document.createElement("textarea");
    textArea.value = script;
    textArea.style.position = "fixed";
    textArea.style.left = "-999999px";
    textArea.style.top = "-999999px";
    textArea.setAttribute('readonly', '');
    
    document.body.appendChild(textArea);
    
    try {
      textArea.focus();
      textArea.select();
      
      // iOS Safari 지원
      if (navigator.userAgent.match(/ipad|iphone/i)) {
        const range = document.createRange();
        range.selectNodeContents(textArea);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        textArea.setSelectionRange(0, 999999);
      }
      
      const successful = document.execCommand('copy');
      
      if (successful) {
        toast.success("전환 추적 스크립트가 복사되었습니다");
      } else {
        throw new Error("execCommand 실패");
      }
    } catch (error) {
      console.error('복사 오류:', error);
      
      // 🔥 최후의 수단: 프롬프트로 스크립트 표시
      toast.error("자동 복사에 실패했습니다. 아래 스크립트를 복사해주세요.");
      
      // 스크립트를 화면에 표시하는 다이얼로그 생성
      setTimeout(() => {
        prompt("아래 스크립트를 복사하세요 (Ctrl+C 또는 Cmd+C):", script);
      }, 100);
    } finally {
      document.body.removeChild(textArea);
    }
  };

  const testAffiliateLink = () => {
    // 테스트용 어필리에이트 링크 열기
    window.open('https://snstomo.jp?ref=test_affiliate_123', '_blank');
    toast.success("테스트 링크가 새 탭에서 열렸습니다");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-blue-600">빠른 시작 가이드</h1>
        <p className="text-gray-600 mt-2">
          어필리에이트 추적 시스템 설정 및 사용 방법
        </p>
      </div>

      {/* 3단계 가이드 */}
      <div className="space-y-4">
        {/* Step 1 */}
        <Card className="border-l-4 border-l-blue-600">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white">
                1
              </div>
              <CardTitle className="text-blue-600">어필리에이트 등록</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-gray-700">
              블로거나 파트너를 어필리에이트로 등록하고 고유 추적 링크를 생성합니다.
            </p>
            <div className="bg-gray-50 p-4 rounded-md space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>이름과 이메일 입력</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>자동으로 고유 ID 생성됨 (예: aff_1696234567890_abc123)</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>추적 링크 생성: https://snstomo.jp?ref=aff_xxx</span>
              </div>
            </div>
            <Button 
              onClick={() => window.location.href = '/admin/affiliates'}
              className="bg-blue-600 hover:bg-blue-700"
            >
              어필리에이트 관리 페이지로 이동
              <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
          </CardContent>
        </Card>

        {/* Step 2 */}
        <Card className="border-l-4 border-l-green-600">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-600 text-white">
                2
              </div>
              <CardTitle className="text-green-600">snstomo.co.jp에 스크립트 설치</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-gray-700">
              전환 추적을 위해 snstomo.co.jp의 결제 완료 페이지에 스크립트를 삽입하세요.
            </p>
            <div className="bg-gray-50 p-4 rounded-md space-y-2">
              <p className="text-sm text-gray-700">
                <strong>설치 위치:</strong>
              </p>
              <ul className="list-disc list-inside text-sm space-y-1 ml-2">
                <li>snstomo.co.jp/payment/complete (결제 완료 페이지)</li>
                <li>snstomo.co.jp/order/success (주문 완료 페이지)</li>
              </ul>
              <p className="text-sm text-gray-700 mt-3">
                <strong>삽입 방법:</strong> 각 페이지의 &lt;/body&gt; 태그 직전에 스크립트 삽입
              </p>
              <p className="text-sm text-purple-600 mt-3 bg-purple-50 p-2 rounded">
                <strong>💡 중요:</strong> 결제 금액을 자동으로 추적하려면 페이지에 결제 금액을 표시하는 요소에 
                <code className="bg-white px-1 mx-1">id="payment-amount"</code> 속성을 추가하세요.
                <br/>예: <code className="bg-white px-1 mt-1 inline-block">&lt;span id="payment-amount"&gt;1000&lt;/span&gt;</code>
              </p>
            </div>
            <Button 
              onClick={copyConversionScript}
              variant="outline"
              className="w-full"
            >
              <Copy className="w-4 h-4 mr-2" />
              전환 추적 스크립트 복사
            </Button>
          </CardContent>
        </Card>

        {/* Step 3 */}
        <Card className="border-l-4 border-l-purple-600">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-600 text-white">
                3
              </div>
              <CardTitle className="text-purple-600">링크 배포 및 모니터링</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-gray-700">
              생성된 추적 링크를 어필리에이트에게 전달하고, 대시보드에서 실시간 성과를 모니터링하세요.
            </p>
            <div className="bg-gray-50 p-4 rounded-md space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-purple-600" />
                <span>어필리에이트가 블로그/SNS에 링크 게시</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-purple-600" />
                <span>방문자가 링크 클릭 → 자동 추적</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-purple-600" />
                <span>고객의 모든 결제가 영구적으로 추적 및 기록</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-purple-600" />
                <span>대시보드에서 실시간 통계 확인</span>
              </div>
            </div>
            <Button 
              onClick={() => window.location.href = '/admin/dashboard'}
              className="bg-purple-600 hover:bg-purple-700 w-full"
            >
              대시보드에서 통계 확인하기
              <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* 작동 원리 */}
      <Card className="border-blue-100 bg-blue-50">
        <CardHeader>
          <CardTitle className="text-blue-600">🔄 작동 원리</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-600 text-white text-xs flex-shrink-0 mt-0.5">
                1
              </div>
              <div>
                <div className="text-blue-600 mb-1">방문자가 어필리에이트 링크 클릭</div>
                <div className="text-sm text-gray-600">
                  https://snstomo.jp?ref=aff_xxx → 자동으로 클릭 추적
                </div>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-600 text-white text-xs flex-shrink-0 mt-0.5">
                2
              </div>
              <div>
                <div className="text-blue-600 mb-1">로컬스토리지에 정보 저장</div>
                <div className="text-sm text-gray-600">
                  어필리에이트 ID와 click_id를 영구 보관 (고객이 삭제하지 않는 한)
                </div>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-600 text-white text-xs flex-shrink-0 mt-0.5">
                3
              </div>
              <div>
                <div className="text-blue-600 mb-1">snstomo.co.jp로 리디렉션</div>
                <div className="text-sm text-gray-600">
                  자동으로 메인 사이트로 이동
                </div>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="flex items-center justify-center w-6 h-6 rounded-full bg-green-600 text-white text-xs flex-shrink-0 mt-0.5">
                4
              </div>
              <div>
                <div className="text-green-600 mb-1">회원가입 또는 결제 완료</div>
                <div className="text-sm text-gray-600">
                  전환 추적 스크립트가 자동으로 전환 기록
                </div>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="flex items-center justify-center w-6 h-6 rounded-full bg-purple-600 text-white text-xs flex-shrink-0 mt-0.5">
                5
              </div>
              <div>
                <div className="text-purple-600 mb-1">실시간 대시보드 업데이트</div>
                <div className="text-sm text-gray-600">
                  클릭 수, 전환 수, 전환율, 수익 자동 계산
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* FAQ */}
      <Card>
        <CardHeader>
          <CardTitle className="text-gray-700">자주 묻는 질문</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="text-blue-600 mb-1">Q: 클릭은 추적되는데 전환이 안 돼요</div>
            <div className="text-sm text-gray-600 ml-4">
              A: snstomo.co.jp에 전환 추적 스크립트가 올바르게 설치되었는지 확인하세요. 
              회원가입/결제 완료 페이지의 &lt;/body&gt; 태그 직전에 스크립트가 있어야 합니다.
            </div>
          </div>
          
          <div>
            <div className="text-blue-600 mb-1">Q: 영구 추적은 어떻게 작동하나요?</div>
            <div className="text-sm text-gray-600 ml-4">
              A: 방문자가 어필리에이트 링크를 클릭하면 해당 정보가 브라우저에 저장됩니다. 
              그 이후 해당 고객이 하는 모든 결제와 회원가입이 영구적으로 어필리에이트의 성과로 기록됩니다.
              고객이 브라우저 쿠키를 삭제하지 않는 한 계속 추적됩니다.
            </div>
          </div>
          
          <div>
            <div className="text-blue-600 mb-1">Q: 같은 고객의 여러 결제는 어떻게 처리되나요?</div>
            <div className="text-sm text-gray-600 ml-4">
              A: 한 번 어필리에이트 링크를 통해 들어온 고객의 모든 결제가 계속 추적됩니다. 
              첫 결제만 전환 수로 카운트되지만, 모든 결제 금액이 매출 및 수수료 계산에 포함됩니다.
            </div>
          </div>
          
          <div>
            <div className="text-blue-600 mb-1">Q: 수수료는 어떻게 계산하나요?</div>
            <div className="text-sm text-gray-600 ml-4">
              A: 각 어필리에이트마다 설정된 수수료율에 따라 자동으로 계산됩니다. 
              예를 들어 수수료율이 10%이고 고객이 1,000엔을 결제하면 100엔이 수수료로 기록됩니다.
              월별 정산 페이지에서 각 어필리에이트의 수수료를 확인할 수 있습니다.
            </div>
          </div>
          
          <div>
            <div className="text-blue-600 mb-1">Q: 결제 금액이 자동으로 추적되지 않아요</div>
            <div className="text-sm text-gray-600 ml-4">
              A: 결제 완료 페이지에서 결제 금액을 표시하는 HTML 요소에 다음 중 하나를 추가하세요:
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li><code className="bg-gray-100 px-1">id="payment-amount"</code> (권장)</li>
                <li><code className="bg-gray-100 px-1">class="payment-amount"</code></li>
                <li><code className="bg-gray-100 px-1">data-payment-amount="1000"</code></li>
                <li>또는 JavaScript로 <code className="bg-gray-100 px-1">window.orderAmount = 1000</code> 설정</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 결제 금액 추적 예제 */}
      <Card className="border-purple-100 bg-purple-50">
        <CardHeader>
          <CardTitle className="text-purple-600">💰 결제 금액 추적 예제</CardTitle>
          <CardDescription>snstomo.co.jp 결제 완료 페이지에 적용할 수 있는 실용적인 예제</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="text-sm text-gray-700 mb-2">
              <strong>방법 1: ID 사용 (가장 권장)</strong>
            </div>
            <div className="bg-white p-3 rounded border border-purple-200">
              <code className="text-xs text-gray-800">
                {`<div class="order-summary">
  <p>お支払い金額</p>
  <div id="payment-amount" class="text-2xl">¥1,000</div>
</div>`}
              </code>
            </div>
          </div>

          <div>
            <div className="text-sm text-gray-700 mb-2">
              <strong>방법 2: data 속성 사용 (표시와 값 분리)</strong>
            </div>
            <div className="bg-white p-3 rounded border border-purple-200">
              <code className="text-xs text-gray-800">
                {`<div data-payment-amount="1000">
  <p>合計金額: <span class="text-xl">¥1,000</span></p>
</div>`}
              </code>
            </div>
          </div>

          <div>
            <div className="text-sm text-gray-700 mb-2">
              <strong>방법 3: 클래스 사용</strong>
            </div>
            <div className="bg-white p-3 rounded border border-purple-200">
              <code className="text-xs text-gray-800">
                {`<div class="total-price-section">
  <span class="payment-amount">1000</span>円
</div>`}
              </code>
            </div>
          </div>

          <div>
            <div className="text-sm text-gray-700 mb-2">
              <strong>방법 4: JavaScript 변수로 설정</strong>
            </div>
            <div className="bg-white p-3 rounded border border-purple-200">
              <code className="text-xs text-gray-800">
                {`<script>
  // 결제 완료 시 금액을 전역 변수로 설정
  window.orderAmount = 1000;
  // 또는
  window.paymentAmount = 1000;
</script>`}
              </code>
            </div>
          </div>

          <div>
            <div className="text-sm text-gray-700 mb-2">
              <strong>방법 5: URL 파라미터 (리디렉션 시 사용)</strong>
            </div>
            <div className="bg-white p-3 rounded border border-purple-200">
              <code className="text-xs text-gray-800">
                {`<!-- 결제 완료 페이지로 리디렉션 시 -->
https://snstomo.co.jp/payment/complete?amount=1000

<!-- 또는 -->
https://snstomo.co.jp/order/success?total=1000`}
              </code>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-md border border-blue-200 mt-4">
            <p className="text-sm text-blue-700">
              <strong>💡 팁:</strong> 스크립트는 자동으로 여러 방법을 시도합니다. 
              위의 방법 중 하나만 구현하면 결제 금액이 자동으로 추적됩니다.
              숫자만 추출되므로 "¥1,000", "1000円", "1,000" 등 어떤 형식이든 작동합니다.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* 실제 결제 시나리오 데모 */}
      <Card className="border-green-100 bg-gradient-to-br from-green-50 to-blue-50">
        <CardHeader>
          <CardTitle className="text-green-600 flex items-center gap-2">
            <PlayCircle className="w-6 h-6" />
            실제 결제 시나리오 시뮬레이션
          </CardTitle>
          <CardDescription>고객이 결제를 완료했을 때 시스템이 어떻게 작동하는지 확인해보세요</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* 시나리오 스텝 */}
          <div className="space-y-3">
            <div className={`p-4 rounded-lg border-2 transition-all ${demoStep >= 1 ? 'bg-blue-50 border-blue-300' : 'bg-white border-gray-200'}`}>
              <div className="flex items-start gap-3">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${demoStep >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                  1
                </div>
                <div className="flex-1">
                  <div className="font-medium text-gray-900">고객이 어필리에이트 링크 클릭</div>
                  <div className="text-sm text-gray-600 mt-1">
                    https://snstomo.jp?ref=aff_blogger_taro
                  </div>
                  {demoStep >= 1 && (
                    <div className="mt-2 p-2 bg-white rounded border border-blue-200 text-xs">
                      <code className="text-blue-600">
                        ✓ 클릭 추적 완료: click_123456<br/>
                        ✓ 어필리에이트: blogger_taro<br/>
                        ✓ 유효기간: 2125년까지 (영구 추적)
                      </code>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className={`p-4 rounded-lg border-2 transition-all ${demoStep >= 2 ? 'bg-purple-50 border-purple-300' : 'bg-white border-gray-200'}`}>
              <div className="flex items-start gap-3">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${demoStep >= 2 ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                  2
                </div>
                <div className="flex-1">
                  <div className="font-medium text-gray-900">snstomo.co.jp로 자동 리디렉션</div>
                  <div className="text-sm text-gray-600 mt-1">
                    어필리에이트 정보가 브라우저에 저장됨
                  </div>
                  {demoStep >= 2 && (
                    <div className="mt-2 p-2 bg-white rounded border border-purple-200 text-xs">
                      <code className="text-purple-600">
                        localStorage에 저장됨:<br/>
                        snstomo_affiliate: {'{affiliateId: "blogger_taro"}'}<br/>
                        snstomo_click_id: "click_123456"
                      </code>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className={`p-4 rounded-lg border-2 transition-all ${demoStep >= 3 ? 'bg-green-50 border-green-300' : 'bg-white border-gray-200'}`}>
              <div className="flex items-start gap-3">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${demoStep >= 3 ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                  3
                </div>
                <div className="flex-1">
                  <div className="font-medium text-gray-900">고객이 ¥5,000 결제 완료</div>
                  <div className="text-sm text-gray-600 mt-1">
                    결제 완료 페이지에 전환 추적 스크립트 실행
                  </div>
                  {demoStep >= 3 && (
                    <div className="mt-2 space-y-2">
                      <div className="p-2 bg-white rounded border border-green-200 text-xs">
                        <code className="text-green-600">
                          스크립트 자동 감지:<br/>
                          - 결제 금액: ¥5,000<br/>
                          - 클릭 ID: click_123456<br/>
                          - 어필리에이트: blogger_taro
                        </code>
                      </div>
                      <div className="p-2 bg-white rounded border border-green-200 text-xs">
                        <code className="text-green-600">
                          API 호출 → /track/conversion<br/>
                          {'{'} clickId: "click_123456", amount: 5000 {'}'}
                        </code>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className={`p-4 rounded-lg border-2 transition-all ${demoStep >= 4 ? 'bg-indigo-50 border-indigo-300' : 'bg-white border-gray-200'}`}>
              <div className="flex items-start gap-3">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${demoStep >= 4 ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                  4
                </div>
                <div className="flex-1">
                  <div className="font-medium text-gray-900">대시보드 자동 업데이트</div>
                  <div className="text-sm text-gray-600 mt-1">
                    실시간으로 통계가 갱신됩니다
                  </div>
                  {demoStep >= 4 && (
                    <div className="mt-2 p-3 bg-white rounded border border-indigo-200">
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <div className="text-gray-500 text-xs">총 매출</div>
                          <div className="text-lg text-indigo-600">¥5,000</div>
                        </div>
                        <div>
                          <div className="text-gray-500 text-xs">수수료 (10%)</div>
                          <div className="text-lg text-green-600">¥500</div>
                        </div>
                        <div>
                          <div className="text-gray-500 text-xs">전환 수</div>
                          <div className="text-lg text-blue-600">1건</div>
                        </div>
                        <div>
                          <div className="text-gray-500 text-xs">전환율</div>
                          <div className="text-lg text-purple-600">100%</div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className={`p-4 rounded-lg border-2 transition-all ${demoStep >= 5 ? 'bg-yellow-50 border-yellow-300' : 'bg-white border-gray-200'}`}>
              <div className="flex items-start gap-3">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${demoStep >= 5 ? 'bg-yellow-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                  5
                </div>
                <div className="flex-1">
                  <div className="font-medium text-gray-900">영구 추적 - 2차 결제</div>
                  <div className="text-sm text-gray-600 mt-1">
                    같은 고객이 1개월 후 다시 ¥10,000 결제
                  </div>
                  {demoStep >= 5 && (
                    <div className="mt-2 space-y-2">
                      <div className="p-2 bg-white rounded border border-yellow-200 text-xs">
                        <code className="text-yellow-700">
                          ✓ 동일한 click_id로 자동 추적<br/>
                          ✓ 추가 매출: ¥10,000<br/>
                          ✓ 추가 수수료: ¥1,000
                        </code>
                      </div>
                      <div className="p-3 bg-white rounded border border-yellow-200">
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <div className="text-gray-500 text-xs">누적 매출</div>
                            <div className="text-lg text-indigo-600">¥15,000</div>
                          </div>
                          <div>
                            <div className="text-gray-500 text-xs">누적 수수료</div>
                            <div className="text-lg text-green-600">¥1,500</div>
                          </div>
                          <div>
                            <div className="text-gray-500 text-xs">전환 수</div>
                            <div className="text-lg text-blue-600">2건</div>
                          </div>
                          <div>
                            <div className="text-gray-500 text-xs">평균 주문액</div>
                            <div className="text-lg text-purple-600">¥7,500</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* 컨트롤 버튼 */}
          <div className="flex gap-2 pt-4 border-t">
            <Button
              onClick={() => {
                setIsDemoRunning(true);
                setDemoStep(0);
                let step = 0;
                const interval = setInterval(() => {
                  step++;
                  setDemoStep(step);
                  if (step >= 5) {
                    clearInterval(interval);
                    setIsDemoRunning(false);
                    toast.success("시뮬레이션 완료! 이것이 실제 추적 흐름입니다.");
                  }
                }, 1000);
              }}
              disabled={isDemoRunning}
              className="bg-green-600 hover:bg-green-700"
            >
              <PlayCircle className="w-4 h-4 mr-2" />
              {isDemoRunning ? "시뮬레이션 중..." : "시뮬레이션 시작"}
            </Button>
            
            <Button
              onClick={() => {
                setDemoStep(0);
                setIsDemoRunning(false);
              }}
              variant="outline"
              disabled={isDemoRunning}
            >
              초기화
            </Button>

            <Button
              onClick={() => window.location.href = '/admin/dashboard'}
              variant="outline"
              className="ml-auto"
            >
              대시보드에서 실제 데이터 확인
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 mt-4">
            <div className="text-sm text-blue-700">
              <strong>💡 핵심 포인트:</strong>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>한 번의 클릭으로 영구 추적 (고객이 삭제하지 않는 한)</li>
                <li>결제 금액이 자동으로 감지되어 수수료 계산</li>
                <li>모든 전환이 실시간으로 대시보드에 반영</li>
                <li>별도 설정 없이 자동으로 작동</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 결제 완료 페이지 실제 구현 예시 */}
      <Card className="border-orange-100 bg-orange-50">
        <CardHeader>
          <CardTitle className="text-orange-600">📄 snstomo.co.jp 결제 완료 페이지 구현 예시</CardTitle>
          <CardDescription>실제로 사용할 수 있는 완전한 HTML 코드</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-white p-4 rounded border border-orange-200">
            <div className="text-sm mb-2">
              <strong>payment-complete.html</strong>
            </div>
            <div className="bg-gray-900 text-gray-100 p-4 rounded text-xs overflow-x-auto">
              <pre><code>{`<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>お支払い完了 - SNSTOMO</title>
  <style>
    body {
      font-family: 'Noto Sans JP', sans-serif;
      background: #f7f9fc;
      padding: 2rem;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background: white;
      padding: 2rem;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    .success-icon {
      width: 64px;
      height: 64px;
      background: #10b981;
      border-radius: 50%;
      margin: 0 auto 1.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 32px;
    }
    h1 {
      text-align: center;
      color: #1f2937;
      margin-bottom: 2rem;
    }
    .order-details {
      background: #f9fafb;
      padding: 1.5rem;
      border-radius: 8px;
      margin-bottom: 2rem;
    }
    .detail-row {
      display: flex;
      justify-content: space-between;
      padding: 0.75rem 0;
      border-bottom: 1px solid #e5e7eb;
    }
    .detail-row:last-child {
      border-bottom: none;
    }
    .total-amount {
      font-size: 2rem;
      font-weight: bold;
      color: #2563eb;
      text-align: center;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="success-icon">✓</div>
    <h1>お支払いが完了しました</h1>
    
    <div class="order-details">
      <div class="detail-row">
        <span>注文番号</span>
        <span><strong>#ORDER-12345</strong></span>
      </div>
      <div class="detail-row">
        <span>お支払い方法</span>
        <span>クレジットカード</span>
      </div>
      <div class="detail-row">
        <span>サービス</span>
        <span>Instagram フォロワー 1000人</span>
      </div>
    </div>
    
    <div style="text-align: center; margin: 2rem 0;">
      <p style="color: #6b7280; margin-bottom: 0.5rem;">お支払い金額</p>
      <!-- 🔥 결제 금액 - 자동 추적됨 -->
      <div id="payment-amount" class="total-amount">¥5,000</div>
    </div>
    
    <div style="background: #dbeafe; padding: 1rem; border-radius: 8px; text-align: center;">
      <p style="color: #1e40af; margin: 0;">
        ご注文ありがとうございました！<br>
        サービスは24時間以内に開始されます。
      </p>
    </div>
  </div>

  <!-- 🔥 SNSTOMO 전환 추적 스크립트 -->
  <script>
  (function() {
    const affiliateData = localStorage.getItem('snstomo_affiliate');
    const clickId = localStorage.getItem('snstomo_click_id');
    
    if (affiliateData && clickId) {
      const affiliate = JSON.parse(affiliateData);
      const now = new Date();
      const expiry = new Date(affiliate.expiry);
      
      if (now < expiry) {
        function extractPaymentAmount() {
          const selectors = [
            '#payment-amount',
            '#order-total',
            '.payment-amount',
            '[data-payment-amount]'
          ];
          
          for (const selector of selectors) {
            const element = document.querySelector(selector);
            if (element) {
              const text = element.textContent || element.getAttribute('data-payment-amount');
              if (text) {
                const amount = parseInt(text.replace(/[^0-9]/g, ''));
                if (!isNaN(amount) && amount > 0) {
                  return amount;
                }
              }
            }
          }
          return 0;
        }
        
        // 🔥 회원 정보 추출 (있는 경우)
        function extractUserInfo() {
          const userInfo = {
            userId: '',
            userEmail: '',
            userName: ''
          };
          
          // userId 추출
          const userIdEl = document.querySelector('#user-id, [data-user-id]');
          if (userIdEl) {
            userInfo.userId = userIdEl.textContent || userIdEl.getAttribute('data-user-id') || '';
          }
          
          // userEmail 추출
          const emailEl = document.querySelector('#user-email, [data-user-email], .user-email');
          if (emailEl) {
            userInfo.userEmail = emailEl.textContent || emailEl.getAttribute('data-user-email') || '';
          }
          
          // userName 추출
          const nameEl = document.querySelector('#user-name, [data-user-name], .user-name');
          if (nameEl) {
            userInfo.userName = nameEl.textContent || nameEl.getAttribute('data-user-name') || '';
          }
          
          // 전역 변수 체크
          if (window.userId) userInfo.userId = window.userId;
          if (window.userEmail) userInfo.userEmail = window.userEmail;
          if (window.userName) userInfo.userName = window.userName;
          
          return userInfo;
        }
        
        const paymentAmount = extractPaymentAmount();
        const userInfo = extractUserInfo();
        
        fetch('${API_BASE}/track/conversion', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ${publicAnonKey}'
          },
          body: JSON.stringify({
            clickId: clickId,
            type: 'purchase',
            amount: paymentAmount,
            userId: userInfo.userId,
            userEmail: userInfo.userEmail,
            userName: userInfo.userName
          })
        }).then(response => response.json())
          .then(data => {
            if (data.success) {
              console.log('✅ SNSTOMO 전환 추적 완료 - 금액: ¥' + paymentAmount);
              console.log('회원 정보:', userInfo);
            }
          })
          .catch(error => {
            console.error('전환 추적 오류:', error);
          });
      }
    }
  })();
  </script>
</body>
</html>`}</code></pre>
            </div>
          </div>

          <Button
            onClick={() => {
              const fullCode = document.querySelector('pre code')?.textContent || '';
              navigator.clipboard.writeText(fullCode);
              toast.success("완전한 HTML 코드가 복사되었습니다");
            }}
            variant="outline"
            className="w-full"
          >
            <Copy className="w-4 h-4 mr-2" />
            전체 HTML 코드 복사
          </Button>

          <div className="bg-green-50 p-4 rounded border border-green-200">
            <p className="text-sm text-green-700">
              <strong>✅ 이 코드의 장점:</strong>
            </p>
            <ul className="list-disc list-inside text-sm text-green-700 mt-2 space-y-1">
              <li>복사해서 바로 사용 가능한 완전한 HTML</li>
              <li>결제 금액이 자동으로 감지됨 (id="payment-amount")</li>
              <li>회원 정보 자동 추출 (userId, userEmail, userName)</li>
              <li>추적 스크립트가 이미 포함되어 있음</li>
              <li>모바일 반응형 디자인</li>
              <li>에러 처리 포함</li>
            </ul>
          </div>
          
          <div className="bg-blue-50 p-4 rounded border border-blue-200 mt-4">
            <p className="text-sm text-blue-700 mb-2">
              <strong>📋 회원 정보 자동 추적:</strong>
            </p>
            <p className="text-sm text-blue-700 mb-2">
              HTML에 다음과 같이 회원 정보를 추가하면 자동으로 추적됩니다:
            </p>
            <div className="bg-white p-3 rounded border border-blue-200">
              <code className="text-xs text-gray-800">
                {`<!-- 방법 1: ID 속성 사용 -->
<span id="user-name">山田太郎</span>
<span id="user-email">yamada@example.com</span>
<span id="user-id">user_12345</span>

<!-- 방법 2: data 속성 사용 -->
<div data-user-name="山田太郎">...</div>
<div data-user-email="yamada@example.com">...</div>
<div data-user-id="user_12345">...</div>

<!-- 방법 3: JavaScript 변수 -->
<script>
window.userName = "山田太郎";
window.userEmail = "yamada@example.com";
window.userId = "user_12345";
</script>`}
              </code>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* URL 파라미터 추적 시스템 */}
      <Card className="border-cyan-100 bg-gradient-to-br from-cyan-50 to-blue-50">
        <CardHeader>
          <CardTitle className="text-cyan-600 flex items-center gap-2">
            <ExternalLink className="w-6 h-6" />
            URL 파라미터 추적 시스템
          </CardTitle>
          <CardDescription>
            parent/grade/rate 파라미터를 통한 유입 추적 및 분석
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div>
              <div className="text-sm text-gray-700 mb-2">
                <strong>🎯 사용 목적</strong>
              </div>
              <p className="text-sm text-gray-600">
                어필리에이트 ref 파라미터와 별개로, 유입 경로를 추가로 추적할 수 있는 시스템입니다.
                parent, grade, rate 파라미터를 통해 다양한 마케팅 채널과 캠페인을 추적하세요.
              </p>
            </div>

            <div className="bg-white p-4 rounded border border-cyan-200">
              <div className="text-sm text-gray-700 mb-3">
                <strong>📝 URL 형식</strong>
              </div>
              <div className="space-y-2">
                <code className="block bg-gray-900 text-green-400 p-3 rounded text-xs">
                  https://snstomo.jp/?parent=daj.gppg&grade=3&rate=0
                </code>
                <code className="block bg-gray-900 text-green-400 p-3 rounded text-xs">
                  https://snstomo.jp/?parent=blogger123&grade=5&rate=10
                </code>
                <code className="block bg-gray-900 text-green-400 p-3 rounded text-xs">
                  https://snstomo.jp/?parent=youtube_channel&grade=4&rate=15
                </code>
              </div>
            </div>

            <div className="bg-white p-4 rounded border border-cyan-200">
              <div className="text-sm text-gray-700 mb-3">
                <strong>🔍 파라미터 설명</strong>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-2">
                  <div className="min-w-20 font-medium text-cyan-600">parent:</div>
                  <div className="text-gray-600">
                    유입 채널 또는 파트너 식별자 (예: 블로거 ID, 채널 이름)
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="min-w-20 font-medium text-cyan-600">grade:</div>
                  <div className="text-gray-600">
                    등급 또는 티어 (예: 1~5 등급, VIP 레벨 등)
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="min-w-20 font-medium text-cyan-600">rate:</div>
                  <div className="text-gray-600">
                    수수료율 또는 할인율 (예: 0, 5, 10, 15)
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-cyan-50 p-4 rounded border border-cyan-200">
              <div className="text-sm text-cyan-700 mb-3">
                <strong>⚙️ 작동 방식</strong>
              </div>
              <ol className="list-decimal list-inside text-sm text-cyan-700 space-y-2">
                <li>사용자가 파라미터가 포함된 URL로 snstomo.jp 방문</li>
                <li>자동으로 파라미터가 백엔드에 저장됨</li>
                <li>사용자는 자동으로 snstomo.co.jp로 리디렉션 (파라미터 포함)</li>
                <li>관리자 페이지에서 모든 추적 데이터 확인 가능</li>
              </ol>
            </div>

            <div className="bg-white p-4 rounded border border-blue-200">
              <div className="text-sm text-gray-700 mb-3">
                <strong>📊 추적 데이터 확인</strong>
              </div>
              <p className="text-sm text-gray-600 mb-3">
                관리자 페이지의 "URL 파라미터 추적" 메뉴에서 다음을 확인할 수 있습니다:
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                <li>모든 추적 데이터 (일시, parent, grade, rate, 리퍼러)</li>
                <li>특정 parent ID로 필터링하여 검색</li>
                <li>Grade 및 Rate 분포 분석</li>
                <li>총 추적 수 및 유니크 parent 수</li>
              </ul>
            </div>

            <Button
              onClick={() => window.location.href = '/admin/url-tracker'}
              className="w-full bg-cyan-600 hover:bg-cyan-700"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              URL 파라미터 추적 페이지로 이동
            </Button>

            <div className="bg-yellow-50 p-4 rounded border border-yellow-200">
              <div className="text-sm text-yellow-700">
                <strong>💡 활용 예시:</strong>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>여러 블로거에게 각각 다른 parent ID 부여</li>
                  <li>캠페인별로 다른 grade 설정 (시즌별, 프로모션별)</li>
                  <li>파트너 티어에 따라 다른 rate 설정</li>
                  <li>A/B 테스트를 위해 다양한 조합 사용</li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}