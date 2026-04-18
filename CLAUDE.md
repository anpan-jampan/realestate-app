# CLAUDE.md — realestate-app

## プロジェクト概要

不動産管理・検索アプリケーション。物件の一覧表示、検索、詳細表示、問い合わせ管理などの機能を提供する。

## 技術スタック

- **Frontend:** Next.js (App Router), React, TypeScript
- **Styling:** Tailwind CSS
- **Database:** Supabase (PostgreSQL)
- **Form:** React Hook Form + Zod
- **Hosting:** Vercel（予定）

## ディレクトリ構成

```
src/
  app/          # Next.js App Router ページ
  components/   # 再利用可能なUIコンポーネント
  lib/          # ユーティリティ・Supabaseクライアント
  types/        # TypeScript型定義
public/         # 静的アセット
```

## 開発コマンド

```bash
npm run dev     # 開発サーバー起動
npm run build   # プロダクションビルド
npm run lint    # ESLint実行
```

## コーディング規約

- TypeScriptの型を必ず定義する（`any`禁止）
- コンポーネントはアロー関数で書く
- ファイル名はkebab-case、コンポーネント名はPascalCase
- コメントは「なぜ」必要な場合のみ記述（コードが自明なものは不要）
- 環境変数は`.env.local`に記載し、絶対にコミットしない

## Git運用ルール

**コードを変更するたびに、必ずGitHubへプッシュすること。**

```bash
git add <変更ファイル>
git commit -m "変更内容を端的に記述"
git push origin main
```

### コミットメッセージの書き方

| prefix | 用途 |
|--------|------|
| `feat:` | 新機能追加 |
| `fix:` | バグ修正 |
| `refactor:` | リファクタリング |
| `style:` | スタイル変更 |
| `docs:` | ドキュメント更新 |
| `chore:` | 設定・依存関係の変更 |

例:
```
feat: 物件一覧ページを追加
fix: 検索フィルターが正しく動作しない問題を修正
```

### ブランチ戦略

- `main` — 常にデプロイ可能な状態を維持
- 作業は直接 `main` へコミット（小規模プロジェクトのため）
- 大きな機能追加はfeatureブランチを切る: `feature/機能名`

### 禁止事項

- `.env.local` のコミット
- `--force` push（特別な理由がない限り）
- `--no-verify` によるフック無効化

## 環境変数

`.env.local` に以下を設定:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```
