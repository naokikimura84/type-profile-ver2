# Type Profile Ver.2

Supabase認証・DB保存前提で作り直す、タイププロファイル次期版の土台です。

## 方針

- 既存の `type-profile` は試作品として残す
- このフォルダは新しいGitHub/Vercel/Supabaseプロジェクト用
- 一般ユーザーは16Personalitiesだけで登録できる
- 詳細ユーザーはタイプ論・イメコン項目をあとから追加できる

## 主要ルート

- `/`
- `/login`
- `/auth/callback`
- `/onboarding`
- `/mypage`
- `/edit/basic`
- `/edit/details`
- `/u/[slug]`
- `/about`
- `/terms`
- `/privacy`

## 次にやること

1. 新しいGitHubリポジトリを作る
2. 新しいVercelプロジェクトを作る
3. 新しいSupabaseプロジェクトを作る
4. Supabase SQLを適用する
5. `.env.local` を作る
6. `@supabase/ssr` と `@supabase/supabase-js` を追加する
7. Googleログインを接続する

## 注意

現時点ではSupabase未接続の画面土台です。ログインボタンや編集フォームはプレースホルダーです。
