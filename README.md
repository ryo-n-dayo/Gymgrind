# Gymgrind

ワークアウトの記録（種目・重量・回数）を管理できる、iPhone専用のトレーニング記録アプリです。

- アカウント登録不要
- 通信は一切行わず、記録はすべて端末内に保存
- 広告・解析ツールなし
- AI分析はApple Intelligence（オンデバイス）のみを使用

このリポジトリには、アプリの紹介・プライバシーポリシー・サポートページを表示するNext.jsサイトが含まれます。iOSアプリ本体のソースコードは含まれません。

サイトは日本語と英語に対応しています。日本語は `/privacy`、英語は `/en/privacy` のように `/en` の下にあり、初めて開いたときはブラウザの言語で自動的に選ばれます。ヘッダーの「日本語 / English」で切り替えると、その選択が優先されます。

## フォルダ構成

```
src/
├── content/          ページの文章（ここを直せばサイトの文言が変わります）
│   ├── ja.ts         日本語
│   ├── en.ts         英語
│   ├── types.ts      文章の型（ja.ts と en.ts で項目をそろえるため）
│   └── index.ts      言語ごとの文章とサポートのメールアドレス
├── app/              ページ（Next.js の App Router）
│   ├── [lang]/       日本語と英語のページ（lang = ja / en）
│   │   ├── layout.tsx
│   │   ├── page.tsx          トップ
│   │   ├── privacy/page.tsx  プライバシーポリシー
│   │   ├── support/page.tsx  サポート
│   │   ├── not-found.tsx     404ページ
│   │   └── [...rest]/        存在しないURLを404ページに回す
│   ├── og.png/       SNSで共有したときの画像
│   ├── favicon.ico, icon.png, apple-icon.png  アイコン
│   ├── robots.ts, sitemap.ts                  検索エンジン向け
│   └── globals.css   スタイル
├── components/       ヘッダー、フッター、FAQなどの部品
├── assets/           ビルド時に使う画像（アプリのアイコン）
├── i18n.ts           言語の一覧、URLの作り方、ページのメタデータ
└── proxy.ts          ブラウザの言語に合わせて日本語 / 英語のページに振り分ける
docs/                 旧GitHub Pages。開くとVercelの同じページに転送するだけ
```

## 開発

Node.js 24 で動かします。

```
npm install
npm run dev
```

## リンク

- [App Storeで見る](https://apps.apple.com/jp/app/gymgrind/id6790394636)
- [公式サイト（Vercel）](https://gymgrind.vercel.app/)
- [プライバシーポリシー](https://gymgrind.vercel.app/privacy)（[英語](https://gymgrind.vercel.app/en/privacy)）
- [サポート](https://gymgrind.vercel.app/support)（[英語](https://gymgrind.vercel.app/en/support)）

---

# Gymgrind

Gymgrind is an iPhone-only workout logging app for tracking exercises, weight, and reps.

- No account required
- No network communication — all records stay on-device
- No ads or analytics
- AI analysis uses Apple Intelligence (on-device) only

This repository includes the Next.js marketing, privacy policy, and support site. It does not include the iOS app source code.

The site is in Japanese and English. Japanese pages have no prefix (`/privacy`) and English pages are under `/en` (`/en/privacy`). On the first visit the language follows the browser; choosing "日本語 / English" in the header overrides that.

## Folder structure

```
src/
├── content/          The text of every page (edit here to change the wording)
│   ├── ja.ts         Japanese
│   ├── en.ts         English
│   ├── types.ts      The shape both languages follow
│   └── index.ts      Text by language and the support email address
├── app/              Pages (Next.js App Router)
│   ├── [lang]/       Japanese and English pages (lang = ja / en)
│   │   ├── layout.tsx
│   │   ├── page.tsx          Home
│   │   ├── privacy/page.tsx  Privacy Policy
│   │   ├── support/page.tsx  Support
│   │   ├── not-found.tsx     404 page
│   │   └── [...rest]/        Sends unknown URLs to the 404 page
│   ├── og.png/       The image shown when a page is shared
│   ├── favicon.ico, icon.png, apple-icon.png  Icons
│   ├── robots.ts, sitemap.ts                  For search engines
│   └── globals.css   Styles
├── components/       Header, footer, FAQ and other pieces
├── assets/           Images used at build time (the app icon)
├── i18n.ts           Languages, URL helpers and page metadata
└── proxy.ts          Sends visitors to the Japanese or English page by browser language
docs/                 Old GitHub Pages; each page forwards to the same page on Vercel
```

## Development

Runs on Node.js 24.

```
npm install
npm run dev
```

## Links

- [Download on the App Store](https://apps.apple.com/app/gymgrind/id6790394636)
- [Website (Vercel)](https://gymgrind.vercel.app/en)
- [Privacy Policy](https://gymgrind.vercel.app/en/privacy)
- [Support](https://gymgrind.vercel.app/en/support)

## Hosting

Vercel automatically deploys the Next.js app from `main`. GitHub Pages still serves `docs/` at ryo-n-dayo.github.io/Gymgrind, where each page now forwards to the same page on Vercel.
