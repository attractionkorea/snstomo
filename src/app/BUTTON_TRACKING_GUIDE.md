# ボタンクリック追跡ガイド

## 概要
このシステムは、ウェブサイト上のボタンクリックを追跡し、管理者ダッシュボードで分析できるようにします。

## 使用方法

### 1. 基本的な使い方

```tsx
import { useButtonTracker } from './components/useButtonTracker';

export default function MyComponent() {
  const trackClick = useButtonTracker();
  
  return (
    <Button onClick={() => {
      trackClick('button_name', 'category');
      // ボタンの通常の処理
    }}>
      クリック
    </Button>
  );
}
```

### 2. パラメータ

- **buttonName** (必須): ボタンの識別子
  - 例: 'hero_signup', 'header_login', 'pricing_cta'
  
- **category** (オプション): ボタンのカテゴリ
  - 'conversion' - コンバージョン関連 (会員登録、購入など)
  - 'navigation' - ナビゲーション関連
  - 'authentication' - 認証関連 (ログイン、ログアウト)
  - 'social' - ソーシャルメディアリンク
  - 'general' - その他 (デフォルト)

### 3. 実装例

#### ヒーローセクションのCTAボタン
```tsx
<Button onClick={() => {
  trackClick('hero_signup', 'conversion');
  window.open('https://snstomo.co.jp/', '_blank');
}}>
  会員登録
</Button>
```

#### ヘッダーのログインボタン
```tsx
<Button onClick={() => {
  trackClick('header_login', 'authentication');
  window.open('https://snstomo.co.jp/#signin', '_blank');
}}>
  ログイン
</Button>
```

#### サービスカードのボタン
```tsx
<Button onClick={() => {
  trackClick('service_instagram_details', 'navigation');
  navigate('/services/instagram');
}}>
  詳細を見る
</Button>
```

#### ソーシャルメディアリンク
```tsx
<a onClick={() => {
  trackClick('footer_twitter', 'social');
  window.open('https://twitter.com/snstomo', '_blank');
}}>
  Twitter
</a>
```

## 推奨ボタン名

### コンバージョン系
- `hero_signup` - ヒーローセクションの会員登録
- `hero_purchase` - ヒーローセクションの購入
- `header_signup` - ヘッダーの会員登録
- `footer_signup` - フッターの会員登録
- `pricing_select_plan` - 料金プラン選択
- `service_order_now` - サービス注文

### ナビゲーション系
- `nav_services` - サービスページへ
- `nav_pricing` - 料金ページへ
- `nav_blog` - ブログページへ
- `service_details` - サービス詳細へ

### 認証系
- `header_login` - ヘッダーログイン
- `hero_login` - ヒーローセクションログイン
- `logout` - ログアウト

### ソーシャル系
- `footer_twitter` - フッターTwitter
- `footer_instagram` - フッターInstagram
- `share_twitter` - Twitter共有

## データの確認

管理者ダッシュボード (`/admin/visitor-analytics`) で以下の情報を確認できます:

1. **総クリック数** - すべてのボタンクリックの合計
2. **ボタン別クリック TOP 20** - 最もクリックされたボタン
3. **カテゴリ別クリック** - カテゴリごとの集計
4. **ページ別クリック** - ページごとの集計
5. **最近のクリック** - リアルタイムのクリック履歴

## 注意事項

- ボタンクリックの追跡はバックグラウンドで行われ、ユーザー体験に影響しません
- 追跡が失敗しても、ボタンの通常の動作は影響を受けません
- プライバシーを尊重し、個人を特定できる情報は収集しません
- データは統計目的のみに使用されます

## トラブルシューティング

### クリックが追跡されない場合

1. `useButtonTracker` が正しくインポートされているか確認
2. ネットワークタブでAPIリクエストが送信されているか確認
3. ブラウザのコンソールでエラーがないか確認

### 管理者ダッシュボードにデータが表示されない場合

1. フィルター設定を確認 (期間が適切か)
2. ページをリフレッシュ
3. バックエンドの接続を確認
