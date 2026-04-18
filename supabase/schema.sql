-- =====================================================
-- 不動産管理アプリ Supabase スキーマ定義
-- Supabase の SQL Editor に貼り付けて実行してください
-- =====================================================

-- 物件テーブルの作成
CREATE TABLE properties (
  id          uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     uuid        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name        text        NOT NULL,
  rent        integer     NOT NULL CHECK (rent > 0),
  area        text        NOT NULL,
  layout      text        NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- RLS（行レベルセキュリティ）を有効化
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;

-- ポリシー: 自分が登録した物件のみ参照できる
CREATE POLICY "自分の物件のみ表示"
  ON properties FOR SELECT
  USING (auth.uid() = user_id);

-- ポリシー: user_id が自分のIDと一致する場合のみ登録できる
CREATE POLICY "自分の物件を登録"
  ON properties FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- ポリシー: 自分が登録した物件のみ更新できる
CREATE POLICY "自分の物件のみ編集"
  ON properties FOR UPDATE
  USING (auth.uid() = user_id);

-- ポリシー: 自分が登録した物件のみ削除できる
CREATE POLICY "自分の物件のみ削除"
  ON properties FOR DELETE
  USING (auth.uid() = user_id);
