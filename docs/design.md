# Type Profile Ver.2 設計メモ

## 目的

一般ユーザーは16Personalitiesだけで始められ、詳しいユーザーは各種タイプ論とイメコン情報まで登録できるプロフィールサービスを作る。

## 画面

- `/` ランディング
- `/login` Google / X ログイン
- `/auth/callback` OAuth callback
- `/onboarding` 表示名、slug、16Personalities
- `/mypage` 本人用概要
- `/edit/basic` 基本プロフィール
- `/edit/details` 詳細タイプ・イメコン
- `/u/[slug]` 公開プロフィール
- `/about`
- `/terms`
- `/privacy`

## 認証

最初はGoogleログインを優先し、Supabase Authのセッション確立を通す。その後、Xログインを追加する。

## 公開設定

初期値は非公開。本人だけが編集でき、`is_public = true` のプロフィールだけ未ログインでも閲覧できる。

## DB

公開情報は `profiles`、内部/集計寄り情報は `profile_meta` に分ける。将来の分布取得に備え、MBTI、エニアグラム、年代、職種、公開状態にindexを置く。

## 画像

アバター1枚のみ保存する。診断用写真やイメコン判定用写真は保存しない。

## 実装順

1. Supabaseプロジェクト作成
2. SQL migration適用
3. `.env.local` 設定
4. `@supabase/ssr` と `@supabase/supabase-js` 追加
5. middlewareとserver/client helper作成
6. Googleログイン
7. onboarding
8. mypage / edit / public profile
9. Xログイン
10. Storage / OGP / 共有導線
