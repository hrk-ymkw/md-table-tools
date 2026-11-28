# Change Log

## 0.0.6

- プレビュー内で `Ctrl+F` / `Cmd+F` を使った検索に対応。
- 拡張の表示を英語と日本語に対応し、日本語パックなしでも設定から切り替え可能に。
- コマンド名を日英併記にし、どちらの言語でも検索可能に。

- Find text in the preview with `Ctrl+F` / `Cmd+F`.
- Choose English or Japanese for the extension without installing a language pack.
- Find the preview command by its English or Japanese name.

## 0.0.5

- 表の編集時に元の Markdown と編集競合を確認し、安全性を改善
- 行列操作と Undo/Redo の整合性を改善
- 実際の VS Code 操作を収録したデモを追加
- 自動テストと VSIX の検証をリリース手順に追加

## 0.0.4

- 表の外をクリックしたときにセル選択が解除されない問題を修正
- VS Marketplace / Open VSX での公開を開始

## 0.0.3

- 非編集中のTab/Shift+Tabで選択セル移動（確定後もTabが効かない問題を修正）
- 拡張アイコン追加

## 0.0.2

- キーボード操作: 矢印キーでセル移動、Enterで編集、Tab/Shift+Tabで隣接セルへ
- Ctrl+Z/Ctrl+Shift+Z(Ctrl+Y)で表編集のundo/redo（独自スナップショット方式）
- ソート/絞り込み中のセル編集を修正（blurによる即コミット解消）
- セル編集中の再描画保留で連続セル移動時のちらつき解消
- セキュリティ: CSP script-src のnonce化、URIハンドラのop制限、表コンテキスト検証

## 0.0.1

- 初回リリース
- 表の直接編集・行列操作・ソート・列フィルタ
- Mermaid / KaTeX / 相対画像対応
- 標準プレビュー相当の双方向スクロール同期
