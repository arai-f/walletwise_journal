# WalletWise Journal UI Design Guidelines

## 1. カラーパレット (Color Palette)

Tailwind CSS の設定に基づき、以下のカラーコードを厳守する。

### テーマカラー

| **用途**          | **クラス名**                    | **カラーコード / 変数** | **備考**                         |
| ----------------- | ------------------------------- | ----------------------- | -------------------------------- |
| **Primary**       | `text-primary` / `bg-primary`   | `#4f46e5` (Indigo-600)  | メインアクション、アクセント     |
| **Primary Dark**  | `bg-primary-dark`               | `#4338ca` (Indigo-700)  | ホバー時の背景・文字色           |
| **Primary Light** | `bg-primary-light`              | `#eef2ff` (Indigo-50)   | 淡い背景、選択状態、ホバー背景   |
| **Success**       | `text-success` / `bg-success`   | `#16a34a` (Green-600)   | 収入、完了、ポジティブな値       |
| **Success Dark**  | `bg-success-dark`               | `#15803d` (Green-700)   | ホバー時の背景・文字色           |
| **Success Light** | `bg-success-light`              | `#f0fdf4` (Green-50)    | 収入系の淡い背景                 |
| **Warning**       | `text-warning` / `bg-warning`   | `#f97316` (Orange-500)  | 注意・警告バナー、アイコン       |
| **Warning Dark**  | `bg-warning-dark`               | `#ea580c` (Orange-600)  | ホバー時の背景・文字色           |
| **Warning Light** | `bg-warning-light`              | `#fff7ed` (Orange-50)   | 警告系の淡い背景                 |
| **Danger**        | `text-danger` / `bg-danger`     | `#dc2626` (Red-600)     | 支出、削除、エラー               |
| **Danger Dark**   | `bg-danger-dark`                | `#b91c1c` (Red-700)     | ホバー時の背景・文字色           |
| **Danger Light**  | `bg-danger-light`               | `#fef2f2` (Red-50)      | 支出・削除系の淡い背景           |

> ※ `*-light`（50番台）背景上でのホバーや枠線には `hover:bg-primary/15`、`hover:bg-danger/15`、`ring-success/20` などテーマカラーの opacity modifier を使用する。
> ※ ブランドロゴ・ヒーローカードのグラデーション（`from-primary to-violet-600`）、AI追加ボタンの虹色装飾（`.ai-rainbow-btn`）、検索ヒット強調（`bg-yellow-200`）は意図的な特殊演出として例外とする。

### ニュートラルカラー (テキスト & 背景)

視認性を確保するため、テキストには高いコントラスト比を持つ色を使用する。

| **用途**                 | **クラス名**         | **カラーコード** | **適用箇所**                                 |
| ------------------------ | -------------------- | ---------------- | -------------------------------------------- |
| **Main Text**            | `text-neutral-900`   | `#111827`        | 見出し、入力値、主要なラベル                 |
| **Body Text**            | `text-neutral-800`   | `#1f2937`        | 一般的な本文                                 |
| **Sub Text**             | `text-neutral-600`   | `#4b5563`        | 補足説明、ラベル（非強調）、アイコン         |
| **Disabled/Placeholder** | `text-neutral-400`   | `#9ca3af`        | プレースホルダー、無効状態                   |
| **Background (Base)**    | `bg-white`           | `#ffffff`        | カード背景、モーダル、入力欄                 |
| **Background**           | `bg-neutral-50`      | `#f9fafb`        | ページ背景                                   |
| **Border**               | `border-neutral-200` | `#e5e7eb`        | カード外枠、セクション枠、モーダルヘッダー線 |
| **Subtle Divider**       | `border-neutral-100` | `#f3f4f6`        | カード内・リスト行間の控えめな区切り線       |
| **Input Border**         | `border-neutral-300` | `#d1d5db`        | 入力フォームの枠線                           |

## 2. タイポグラフィ (Typography)

- **Font Family**: `Inter`, `BIZ UDPGothic`, sans-serif
- **Font Weight**:（`font-semibold` は使用せず、以下3段階に統一する）
  - **Bold (`font-bold`)**: ページタイトル、強調ボタン（Primary Button）、金額などの重要数値、視認性確保が必要な小ラベル（`text-xs` / `text-[10px]`）やセクション小見出し
  - **Medium (`font-medium`)**: リストの項目名、小見出し、標準ラベル
  - **Regular (`font-normal`)**: 本文、補足説明

## 3. フォームエレメント (Form Elements)

入力フォーム（Input, Select）は、操作しやすく、かつ画面を圧迫しないサイズに統一する。

### 基本スタイル (Base Style)

すべての入力要素（`input[type="text"]`, `input[type="number"]`, `input[type="date"]`, `select`）に適用する。

- **高さ (Height)**: `h-9` (36px)
- **文字サイズ**: `text-sm` (14px)
- **文字色**: `text-neutral-900` (入力値はくっきりと)
- **背景色**: `bg-white`
- **枠線**: `border border-neutral-300`
- **角丸**: `rounded-lg`
- **パディング**: `px-2` (左右 8px)

### フォーカス状態 (Focus State)

- **Ring**: `focus:ring-2` `focus:ring-primary` (インディゴ系のリング)
- **Border**: `focus:border-primary`

### コード例 (Tailwind)

HTML

```
<input type="text" class="h-9 w-full border border-neutral-300 rounded-lg px-2 text-sm text-neutral-900 focus:ring-2 focus:ring-primary focus:border-primary">
```

## 4. ボタン (Buttons)

### Primary Button (保存、登録、主要アクション)

- **背景**: `bg-primary` → Hover: `bg-primary-dark`
- **文字**: `text-white` `font-bold`
- **影**: `shadow-sm`
- **角丸**: `rounded-lg`
- **パディング**: `px-4 py-1.5` (テキストサイズや配置により微調整可)

### Secondary / Cancel Button (キャンセル、戻る)

- **背景**: `bg-white` → Hover: `bg-neutral-50`
- **枠線**: `border border-neutral-300`
- **文字**: `text-neutral-700` `font-bold`
- **角丸**: `rounded-lg`

### Icon Button (リスト内の編集・削除など)

- **サイズ**: `p-2` または `w-8 h-8` で正方形に近い形を保つ
- **背景 / アイコン色**:
  - 編集: `text-primary` → Hover: `hover:text-primary-dark hover:bg-primary-light`
  - 削除: `text-danger` → Hover: `hover:text-danger-dark hover:bg-danger-light`
  - 保存（インライン）: `text-success` → Hover: `hover:text-success-dark`
  - その他: `text-neutral-600` → Hover: `hover:bg-neutral-100`（`bg-neutral-50` 上では `hover:bg-white`）

## 5. リスト・カード (Lists & Cards)

設定画面や一覧画面で使用するリスト項目のスタイル。

### リストアイテム (List Item Container)

用途に応じて以下の2パターンを使い分ける。

1. **設定画面のフラットリスト（基本）**:
   - **ページ背景**: `bg-neutral-50`
   - **セクション外枠**: `bg-white border-y border-neutral-200 divide-y divide-neutral-100`（ヘッダー下線直下は `border-b border-neutral-200` とし、追加・編集フォームも同コンテナ内に配置して二重線を防ぐ）
   - **各行**: `py-3 px-5 hover:bg-neutral-50`（個別の `border-b` は付けず、親の `divide-y` で区切る）
2. **独立カード型リスト（AIインサイト等）**:
   - **背景**: `bg-neutral-50`（淡いグレー）
   - **枠線**: なし、または `border border-neutral-200`
   - **角丸**: `rounded-md`
   - **パディング**: `p-3`
   - **マージン**: 下部に `mb-2`

### ドラッグハンドル (Drag Handle)

- **アイコン**: `faGripVertical`（`<i class="fas fa-grip-vertical"></i>`）
- **タッチ領域・操作性**: `w-10 h-10 flex items-center justify-center touch-none select-none`
- **色**: `text-neutral-500` (常時視認可能にする) → Hover: `text-neutral-700`、Active: `active:text-primary active:bg-primary-light`
- **カーソル**: `cursor-move`

### 情報の階層構造

1. **メイン情報 (名前など)**: `font-medium text-neutral-900`
2. **サブ情報 (日付、金額など)**: `text-xs` または `text-sm`、`text-neutral-600`

## 6. モーダル (Modals)

- **オーバーレイ**: `modal-overlay`（`--color-overlay: rgba(0, 0, 0, 0.25)`）
- **コンテナ背景**: `bg-white`
- **角丸**: `rounded-2xl`（スマホ全画面時は `rounded-none md:rounded-2xl`）
- **影**: `shadow-xl`
- **ヘッダー**: タイトルは `text-lg font-bold text-neutral-900`、下線 `border-b border-neutral-200`

### 運用ルール

- **数値を直接書かない**: 色を指定する際は HEX コードを直接書かず、必ず定義済みのクラス（`text-neutral-900` 等）や `THEME_COLORS` / CSS 変数を使用する。
- **不透明度の統一**: 薄くしたい場合は `text-neutral-400` のように色自体を変えるか、`opacity-50` のようにユーティリティを使う（チャート非選択時の強調差やドラッグゴーストなど視覚演出上の意図的な指定は例外）。
- **スマホファースト**: 複雑なレイアウト（テーブルや横並び）は、スマホ表示時に `flex-col` 等で縦積みに切り替えることを基本とする。
