# CLAUDE.md — realestate-app

## プロジェクト概要

Supabase認証付き不動産管理Webアプリケーション。物件の一覧表示・検索と、メール/パスワード認証による会員管理を提供する。

## 技術スタック

- **Frontend:** React 19 + Vite
- **Routing:** React Router v7
- **Auth / DB:** Supabase
- **Styling:** カスタムCSS（App.css）

## ディレクトリ構成

```
src/
  lib/
    supabase.js         # Supabaseクライアント初期化
  contexts/
    AuthContext.jsx     # 認証状態のグローバル管理
  components/
    Header.jsx          # ヘッダー（ログアウトボタン含む）
    PrivateRoute.jsx    # 未認証ユーザーのリダイレクトガード
  pages/
    LoginPage.jsx       # ログイン画面
    RegisterPage.jsx    # 会員登録画面
    PropertiesPage.jsx  # 物件一覧画面（ダミーデータ）
```

## 開発コマンド

```bash
npm run dev     # 開発サーバー起動（http://localhost:5173）
npm run build   # プロダクションビルド
npm run lint    # ESLint実行
```

## 環境変数

`.env`（Gitignore済み）に以下を設定:

```
VITE_SUPABASE_URL=https://...supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

## Git運用ルール

**コードを変更するたびに、必ずGitHubへプッシュすること。**

```bash
git add <変更ファイル>
git commit -m "変更内容を端的に記述"
git push origin main
```

### コミットメッセージ prefix

| prefix | 用途 |
|--------|------|
| `feat:` | 新機能追加 |
| `fix:` | バグ修正 |
| `refactor:` | リファクタリング |
| `style:` | スタイル変更 |
| `docs:` | ドキュメント更新 |
| `chore:` | 設定・依存関係の変更 |

### 禁止事項

- `.env` のコミット（.gitignoreで除外済み）
- `--force` push
- `--no-verify` によるフック無効化
