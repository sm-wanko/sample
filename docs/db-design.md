# 日本酒クイズサービス DB 設計

日本酒に関する 4 択クイズ（全 20 問）と会員・管理機能を提供するためのデータモデル案です。RDB（例: PostgreSQL/MySQL）を想定しています。

## ER 図（テキスト表記）
```
users ─┬─< quiz_attempts ─┬─< quiz_responses >─ questions >─ quizzes
       │                  │                      │
       │                  │                      └─< choices
       │                  └─ password_reset_tokens
       └─< admin_activity_logs
```

## テーブル定義

### users（受講者会員）
- id (PK, bigint, auto increment)
- email (varchar, unique, not null)
- password_hash (varchar, not null)
- name (varchar, not null)
- status (enum: active/banned/invited, default active)
- last_login_at (timestamp)
- created_at (timestamp, default now)
- updated_at (timestamp, default now)

### admins（管理者アカウント）
- id (PK, bigint, auto increment)
- email (varchar, unique, not null)
- password_hash (varchar, not null)
- name (varchar, not null)
- role (enum: owner/manager/support)
- created_at (timestamp, default now)
- updated_at (timestamp, default now)

### quizzes（クイズセット）
- id (PK, bigint)
- title (varchar) — 例: "日本酒基礎クイズ 20 問"
- description (text)
- total_questions (int)
- is_active (boolean)
- version (int) — 集計比較用にバージョン管理
- created_at/updated_at (timestamp)

### questions（設問）
- id (PK, bigint)
- quiz_id (FK → quizzes.id)
- question_no (int, not null) — 表示順（1〜20）
- body (text, not null)
- explanation (text) — 解説
- difficulty (enum: easy/normal/hard)
- created_at/updated_at (timestamp)

### choices（選択肢）
- id (PK, bigint)
- question_id (FK → questions.id)
- label (varchar, not null) — 選択肢文言
- is_correct (boolean, not null)
- created_at/updated_at (timestamp)

### quiz_attempts（受講セッション）
- id (PK, bigint)
- user_id (FK → users.id)
- quiz_id (FK → quizzes.id)
- started_at (timestamp, default now)
- completed_at (timestamp)
- score (int) — 合計点（100 点換算など）
- correct_count (int)
- question_count (int)
- version_snapshot (int) — 受講時のクイズバージョン
- created_at/updated_at (timestamp)

### quiz_responses（回答履歴）
- id (PK, bigint)
- attempt_id (FK → quiz_attempts.id)
- question_id (FK → questions.id)
- choice_id (FK → choices.id)
- is_correct (boolean)
- answered_at (timestamp, default now)

### password_reset_tokens
- id (PK, bigint)
- user_id (FK → users.id)
- token (varchar, unique, not null)
- expires_at (timestamp, not null)
- used_at (timestamp)
- created_at (timestamp, default now)

### admin_activity_logs（監査ログ）
- id (PK, bigint)
- admin_id (FK → admins.id)
- action (varchar) — user.create / user.update / csv.export など
- target_user_id (FK → users.id, nullable)
- detail (jsonb/text)
- created_at (timestamp, default now)

## 集計・監視のためのビュー/インデックス
- **question_answer_rates_view**: question_id ごとに `correct_count / response_count` を集計し回答率を算出。管理ダッシュボードの設問別正答率に使用。
- **user_score_trends_view**: quiz_id × version × 日付単位で平均点・最高点・受講者数を集計し、過去比較グラフに使用。
- **インデックス例**:
  - users(email), admins(email) に unique index
  - quiz_attempts(user_id), quiz_attempts(quiz_id, started_at)
  - quiz_responses(question_id), quiz_responses(attempt_id)
  - password_reset_tokens(token)

## ユースケースとテーブル対応
- **会員登録/ログイン**: users（メール・パスワード格納）。
- **パスワードリセット**: password_reset_tokens を発行し、有効期限と使用済みを管理。
- **管理者 CRUD**: admins と users を対象に admin_activity_logs へ操作を記録。
- **回答状況確認**: quiz_attempts（受講状況、点数、日時）と quiz_responses（問別回答）。
- **回答率・合計点サマリー**: question_answer_rates_view、user_score_trends_view をダッシュボードに提供。
- **CSV ダウンロード**: quiz_attempts と quiz_responses を基に「ユーザー一覧」「受講履歴」「問別結果」をエクスポート。
