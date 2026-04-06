# DESIGN.md — ちゅうりん整形外科・脊椎クリニック

ちゅうりん整形外科・脊椎クリニックのウェブサイトは、Apple的なミニマリズムの美学を医療クリニックに適用したデザインです。オレンジ×黒を基調としたカラースキームは、ロゴマーク（オレンジの牛モチーフ）から抽出されており、力強さと温かさを同時に表現します。Buddica・イノルト整形外科のデザインエッセンス（大胆な写真使い、ダーク&ライト交互セクション、アクセントカラーによるCTA強調）を融合しています。

**Key Characteristics:**
- オレンジ（`#F39800`）×ダークトーン（`#1A1A1A`）のデュアルカラースキーム
- Apple式のダーク/ライト交互セクションリズム
- 大胆な写真使いと十分な余白
- Noto Sans JP による日本語最適化タイポグラフィ
- 高齢者も見やすい最小20pxフォントサイズ
- ピル型CTAボタン（border-radius: 980px）
- ナビゲーションの半透明ガラス効果
- マテリアルデザインベースのユーザビリティ

---

## Colors

### Primary
- **Primary Orange** (`#F39800`): ロゴカラー、CTAボタン、アクセント。サイト全体の活力を表現。
- **Deep Black** (`#1A1A1A`): ヘッダー、フッター、ダークセクション背景。プレミアム感の演出。
- **Near Black** (`#2D2D2D`): カード背景（ダーク）、サブ的な暗い背景。

### Surface
- **Light Gray** (`#F5F5F7`): Apple式ライトセクション背景。わずかなブルーグレーで無機質さを回避。
- **Warm White** (`#FAFAFA`): メインコンテンツ背景。
- **Pure White** (`#FFFFFF`): カード背景、テキスト（ダーク上）。

### Text
- **Text Primary** (`#1D1D1F`): ライト背景上の見出し・本文。
- **Text Secondary** (`#6E6E73`): 補助テキスト、日付、サブ情報。
- **Text White** (`#FFFFFF`): ダーク背景上のテキスト。
- **Text Muted** (`rgba(0, 0, 0, 0.56)`): 薄い補助テキスト。

### Interactive
- **CTA Orange** (`#F39800`): 主要CTAボタン背景。
- **CTA Orange Hover** (`#E08800`): ホバー時のオレンジ。
- **CTA Orange Active** (`#CC7A00`): アクティブ時のオレンジ。
- **Link Dark** (`#F39800`): ライト背景上のリンク色。
- **Link Light** (`#FFB84D`): ダーク背景上のリンク色。

### Accent
- **Accent Green** (`#4CAF50`): WEB予約ボタン。
- **Section Dark** (`#1A1A1A`): ダーク交互セクション。
- **Section Light** (`#F5F5F7`): ライト交互セクション。

### Shadow
- **Card Shadow**: `rgba(0, 0, 0, 0.08) 0px 4px 24px 0px` — 控えめで自然な浮遊感。
- **Nav Shadow**: `rgba(0, 0, 0, 0.15) 0px 2px 12px 0px` — ナビゲーション用微細影。

---

## Typography

### Font Family
- **Primary**: `"Noto Sans JP", "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", sans-serif`
- **Accent**: そのまま Primary と同じ（統一感重視）

### Hierarchy

| 役割 | サイズ | ウェイト | 行間 | 字間 | 用途 |
|------|--------|----------|------|------|------|
| KV キャッチ | 42px | 700 | 1.4 | 0.05em | キービジュアルの大見出し |
| Section h2 | 32px | 700 | 1.4 | 0.04em | セクション見出し |
| Sub h3 | 24px | 600 | 1.4 | 0.02em | サブ見出し |
| Body | 20px | 400 | 1.8 | 0.02em | 標準本文 |
| Body Emphasis | 20px | 600 | 1.6 | 0.02em | 強調本文 |
| Sub Text | 18px | 400 | 1.6 | 0.01em | 補助テキスト |
| Button | 18px | 500 | 1.0 | 0.04em | ボタンテキスト |
| Header Info | 15px | 400 | 1.4 | 0 | ヘッダー補助情報（例外的に15px） |

### Principles
- 最小フォントサイズ20px（高齢者・老眼配慮）
- ヘッダー補助情報のみ15px許容
- ウェイトは 400（Regular）〜700（Bold）の範囲
- 見出しはセンター揃え、本文は左揃え

---

## Components

### Buttons

**Primary CTA（オレンジ）**
- Background: `#F39800`
- Text: `#FFFFFF`
- Padding: 14px 36px
- Radius: 980px（ピル型）
- Font: Noto Sans JP, 18px, weight 500
- Hover: background `#E08800`, transform: translateY(-2px)
- Active: background `#CC7A00`
- Transition: all 0.3s ease

**Secondary CTA（アウトライン）**
- Background: transparent
- Text: `#F39800`
- Border: 2px solid `#F39800`
- Padding: 12px 32px
- Radius: 980px
- Hover: background `#F39800`, text `#FFFFFF`

**WEB予約ボタン**
- Background: `#4CAF50`
- Text: `#FFFFFF`
- Padding: 10px 24px
- Radius: 8px
- Hover: background `#43A047`

**診療メニューボタン（ピル型）**
- Background: `#FFFFFF`
- Text: `#1D1D1F`
- Border: 2px solid `#E0E0E0`
- Padding: 12px 28px
- Radius: 980px
- Hover: border-color `#F39800`, color `#F39800`
- Material Icon left + text right, 1行配置

### Cards & Containers
- Background: `#FFFFFF`（ライト）または `#2D2D2D`（ダーク）
- Border: none
- Radius: 12px
- Shadow: `rgba(0, 0, 0, 0.08) 0px 4px 24px 0px`
- Padding: 32px〜48px

### Navigation
- Background: `rgba(26, 26, 26, 0.92)` + `backdrop-filter: saturate(180%) blur(20px)`
- Height: 60px
- Text: `#FFFFFF`, 16px, weight 400
- Active: オレンジ下線
- Sticky: scroll時に固定
- WEB予約ボタンを右端に配置

### Section Rhythm
1. ダークセクション（`#1A1A1A`背景、白テキスト）
2. ライトセクション（`#F5F5F7`背景、ダークテキスト）
3. ホワイトセクション（`#FFFFFF`背景、ダークテキスト）
- 交互に配置してシネマティックなリズムを作る

---

## Layout

### Grid & Container
- Max content width: 1100px
- Padding: 0 40px（左右余白）
- セクション間スペース: 80px〜100px

### Spacing Scale
- 基本単位: 8px
- XS: 8px / S: 16px / M: 24px / L: 32px / XL: 48px / XXL: 64px / XXXL: 80px

### Border Radius Scale
- Small (8px): ボタン、入力フィールド
- Medium (12px): カード、コンテナ
- Large (16px): 大きなパネル
- Pill (980px): CTAリンク、診療メニューボタン
- Circle (50%): アイコンボタン

---

## Do / Don't

### Do
- オレンジ（`#F39800`）はCTAとアクセントのみに使用
- ダーク/ライトセクションを交互に配置
- 十分な余白（80px+）でブロックを明確に分離
- 写真は大胆に大きく表示
- ピル型ボタンでApple的な洗練さを表現
- 高齢者配慮で文字は20px以上

### Don't
- border-topやborder-leftの付箋的な4px強調線は禁止
- アイコンの多用（チープになるため）
- 英語の装飾的な使用（視認性重視）
- グラデーション背景（ソリッドカラーのみ）
- 12px未満のフォントサイズ
- 複数のアクセントカラー導入（オレンジに一本化）
