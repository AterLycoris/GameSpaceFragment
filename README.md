# GameSpaceFragment

ブラウザで遊べるミニゲーム置き場。GitHub Pages で公開する静的サイト。

- 謎解き中心のミニゲームを大量に置く
- 連携ストーリーのミニゲームでは、能力値や進行フラグをゲーム間で共有する
- データ保存は各プレイヤーのブラウザ（localStorage）

## 構成

- `index.html` … ゲーム一覧（トップページ）
- `mypage.html` … マイページ（プロフィール、キャラクター、プレイ記録、セーブデータ管理）
- `assets/style.css` … 共通スタイル（既定は白背景、ナイトモード切り替え対応）
- `assets/theme.js` … テーマ切り替え。各ページの `<head>` で読み込む
- `assets/save.js` … 共通保存層。全ゲームはここを通して読み書きする
- `assets/games.js` … ゲーム一覧データ
- `games/<id>/index.html` … 各ゲーム（フォルダごとに完結）

## ゲームの追加方法

1. `games/<id>/index.html` を作る（`id` は保存データのキーになるので公開後に変えない）
2. `assets/games.js` の `GSF_GAMES` に1件足す
3. ゲーム内では `<head>` で `../../assets/theme.js` と `../../assets/style.css` を読み込み、本文で `../../assets/save.js` を読み込み、`GSF.recordPlay(id)` / `GSF.recordClear(id, score)` で記録する

## 公開

GitHub Pages の Source を `main` ブランチの `/ (root)` に設定する。
