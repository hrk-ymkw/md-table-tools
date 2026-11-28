# Markdown Table Tools

[English](README.md) | 日本語

Markdownファイルを全画面プレビューしながら、表を直接編集できる拡張機能です。

![セルを直接編集してTabで隣のセルへ移動するデモ](images/demo-edit.gif)

## インストール

- **VS Code**: [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=hrk-ymkw.md-table-tools) からインストール
- **Windsurf / Devin Desktop 等**: [Open VSX](https://open-vsx.org/extension/hrk-ymkw/md-table-tools) からインストール

VSIX を手元で作成する場合は `npm ci && npm run package` を実行し、
「Install from VSIX」を実行してください。

## 使い方

Markdown ファイルを開き、コマンドパレットから「テーブルプレビューを開く」を実行します。コマンドは `Open Table Preview` と入力しても検索できます。

ショートカット `Ctrl+Alt+V`（Mac: `Cmd+Alt+V`）も用意していますが、VS Code の音声入力と競合する場合があります。その場合はコマンドパレットを使うか、キーボードショートカット設定で別のキーを割り当ててください。

## 機能

- **セルの直接編集**: プレビュー内の表のセルをクリックして編集
  - `Enter` で確定、`Esc` でキャンセル、`Shift+Enter` でセル内改行（`<br>` として保存）
  - `Tab` / `Shift+Tab` で確定しつつ隣接セルの編集へ
- **キーボード移動**: セル選択状態で矢印キー移動、`Enter`で編集開始
- **取り消し/やり直し**: `Ctrl+Z` / `Ctrl+Shift+Z`（`Ctrl+Y`）で表編集を巻き戻し
- **行・列の追加/削除**: 表を右クリックしてコンテキストメニューから操作
- **ソート**: ヘッダークリックで昇順/降順を切り替え
- **列フィルタ**: ヘッダー下の入力欄で絞り込み（表示のみ、ソースは変更しません）
- **プレビュー内の検索**: プレビューを選択して `Ctrl+F`（Mac: `Cmd+F`）を押すと、表示中の文書を検索できます。
- **自動保存**: 編集は既定で自動保存されます
- **標準プレビュー相当の表示**: Mermaid・数式(KaTeX)・相対画像・リンクをサポート
- **スクロール同期**: エディタとプレビューが双方向に追従します

列を追加・削除すると、別の列に条件が適用されないよう、ソートとフィルタは解除されます。

### ソート・フィルタ・行列操作

![ソート、フィルタ、行列追加のデモ](images/demo-operations.gif)

### Mermaid・数式・画像とスクロール同期

![Mermaid、数式、画像と双方向スクロール同期のデモ](images/demo-preview.gif)

## 表示言語

VS Code の設定画面で `mdTableTools.language` を検索し、`auto`・`ja`・`en` から選択して、ウィンドウを再読み込みしてください。`auto` は VS Code の表示言語に従い、日本語以外は英語を使います。日本語パックがなくても `ja` を選べます。この設定はプレビューと拡張の通知に適用されます。コマンド名は日英併記で、他の設定説明は VS Code の表示言語に従います。

## 設定

| 設定 | 既定 | 説明 |
|---|---|---|
| `mdTableTools.autoSave` | `true` | 表の編集を自動保存する |
| `mdTableTools.openIn` | `"active"` | `"beside"` で横並び表示に変更 |
| `mdTableTools.language` | `"auto"` | 拡張機能の表示言語。変更後はウィンドウを再読み込み |

スクロール同期は標準プレビューと同じ設定（`markdown.preview.scrollEditorWithPreview` /
`markdown.preview.scrollPreviewWithEditor`）に従います。

## 動作環境

VS Code 系IDE（VS Code / Windsurf / Devin Desktop 等）を想定しています。
Mermaid・数式・標準スタイルはIDE同梱のMarkdown関連拡張の資産を再利用するため、
それらが同梱されていない環境では簡易表示になります。

## 開発・検証

`npm test` で単体テスト、`npm run test:integration` で VS Code の Extension Host テスト、`npm run test:e2e` と `node test/e2e/settings.js` で実 VS Code の画面操作テストを実行できます。
配布用 VSIX の確認方法と実画面の検証範囲は [検証記録](docs/verification.md) を参照してください。

## リリース（メンテナー向け）

利用者の承認後、バージョンと変更履歴を更新し、対応するタグを push します。GitHub Actions はテストと VSIX 検証の後に両ストアへ公開し、GitHub Release を作成します。必要なシークレットと失敗時の対応は[公開手順](https://github.com/hrk-ymkw/md-table-tools/blob/main/docs/release.md)を参照してください。

## ライセンス

MIT
