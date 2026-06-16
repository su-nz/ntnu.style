# NTNU Style — 國立臺灣師範大學品牌設計系統

把師大官方視覺識別系統(Visual Identity System)整理成一份**機器可讀、可直接套用**的設計系統,讓人類設計師與 AI(Claude Code 等)都能快速產出「師大風格」的網頁、介面、簡報與圖像。

核心規格採用 Google 的 [`design.md`](https://github.com/google/design.md) 格式,並附上現成的 CSS / Tailwind token 與一個可呼叫的 Claude Code Skill。

> 來源:師大官方《視覺識別系統》手冊(132 頁)與 [www.ntnu.edu.tw](https://www.ntnu.edu.tw)。

---

## 這份專案包含什麼

| 檔案 | 用途 |
|------|------|
| [`ntnu.design.md`](ntnu.design.md) | **主規格**。色彩、字體、校徽/標準字組合、招牌「織紋馬賽克帶」、元件、RWD、吉祥物、28 色學院輔助色 — 全部 token 化 |
| [`tokens/ntnu-tokens.css`](tokens/ntnu-tokens.css) | CSS 變數(`--ntnu-*`),可直接 import 套用 |
| [`tokens/tailwind.ntnu.cjs`](tokens/tailwind.ntnu.cjs) | Tailwind preset(`bg-ntnu-maroon`、`rounded-ntnu-lg`…) |
| [`.claude/skills/ntnu-style/SKILL.md`](.claude/skills/ntnu-style/SKILL.md) | Claude Code 技能,輸入 `/ntnu-style` 即載入品牌規範 |
| [`hp.design.md`](hp.design.md) | 參考用的範本(HP 設計系統),`ntnu.design.md` 的格式即仿照它 |
| [`asset/`](asset/) | 校徽、標準字、名片等識別素材(PNG) |

> ⚠️ 原始 270MB 的 VIS PDF 因超過 GitHub 100MB 上限,已列入 `.gitignore`,不在版控內。

---

## 怎麼使用 / 怎麼呼叫

### 方式 A — 在 Claude Code 用 Skill(最推薦)

clone 本專案後,在這個資料夾開啟 Claude Code,直接呼叫技能:

```
/ntnu-style 幫我做一個師大某學系的首頁,要有紅色 masthead、最新消息卡片、頁尾
```

Claude 會自動讀取 `ntnu.design.md` 與 token 檔,套用正確的色彩、字體、圓角、馬賽克帶與品牌規則。也可以不帶指令先 `/ntnu-style` 載入規範,再描述需求。

### 方式 B — 直接用 CSS 變數

在你的專案引入 token 檔:

```html
<link rel="stylesheet" href="tokens/ntnu-tokens.css">
```

```css
@import "tokens/ntnu-tokens.css"; /* 或用 @import */

.btn-primary {
  background: var(--ntnu-maroon);
  color: var(--ntnu-on-primary);
  border-radius: var(--ntnu-radius-sm);   /* 4px */
  padding: var(--ntnu-space-sm) var(--ntnu-space-xl);
  font-family: var(--ntnu-font-sans);
  font-weight: var(--ntnu-weight-bold);
  text-transform: uppercase;
}

.masthead {
  background: var(--ntnu-maroon);
  color: var(--ntnu-on-primary);
}
```

附帶一個現成的招牌馬賽克帶樣式(原型用,正式請換官方向量素材):

```html
<div class="ntnu-mosaic-band"></div>
```

### 方式 C — 用 Tailwind preset

在 `tailwind.config.js` 掛上 preset:

```js
// tailwind.config.js
module.exports = {
  presets: [require('./tokens/tailwind.ntnu.cjs')],
  content: ['./src/**/*.{html,js,ts,jsx,tsx,vue}'],
}
```

接著直接用語意化 class:

```html
<header class="bg-ntnu-maroon text-ntnu-canvas px-ntnu-xxl py-ntnu-md">
  <!-- 校徽 + 標準字 lockup（請放官方素材，勿重畫） -->
</header>

<article class="bg-ntnu-canvas rounded-ntnu-lg shadow-ntnu-soft p-ntnu-xl">
  <p class="text-ntnu-graphite caption-md">2026.06.17</p>
  <h3 class="text-display-sm text-ntnu-ink">最新消息標題</h3>
  <a class="text-ntnu-maroon">更多 →</a>
</article>
```

### 方式 D — 當設計參考閱讀

直接讀 [`ntnu.design.md`](ntnu.design.md)。它用 token 名稱(`{colors.primary}`、`{rounded.sm}`、`mosaic-band`)描述每個元件,並可用 `npx @google/design.md lint ntnu.design.md` 檢查引用是否完整。

---

## 核心品牌速查

| 項目 | 值 |
|------|-----|
| 校徽紅(主色) | `#93272c` — Pantone 7622 C |
| 師大藍(輔色) | `#003865` — Pantone 2955 C |
| 標準黑(內文) | `#2d2926` — Pantone Black C(暖黑) |
| 亮紅(漸層) | `#ba0c2f` — Pantone 200 C |
| 中性灰階 | cloud `#f5f5f4` · fog `#e6e6e3` · mist `#c8c9c7` · steel `#a7a8aa` · charcoal `#53565a` |
| 英文字體 | Helvetica Neue(替代 Arial / Inter) |
| 中文字體 | 黑體 / 思源黑體(Source Han Sans TC) |
| 圓角 | 按鈕/輸入 4px · 卡片 8px · 特色磚/相片 12px · **校徽才用正圓** |

---

## 品牌規則(務必遵守)

- **校徽**(木鐸六瓣圓形徽 + 師大)與**毛筆標準字**「國立臺灣師範大學」是**固定向量素材** —— 只能擺放,不可重畫、改字型、改間距、變形、變色或加外框。
- 淺底用「紅徽 + 黑字」;深底(紅/藍/灰)用**反白**徽標。
- **織紋馬賽克帶**(`mosaic-band`)是招牌母題:只貼在頁緣、接縫、旗幟尖端或 hero 區塊,**不要鋪在內文底下**當材質。
- 主色要克制 —— 紅色 masthead + 一個 CTA + 一道馬賽克接縫,每個畫面的紅色訊號就夠了。
- 28 色**學院輔助色**只用於學院/單位的顏色分類,不進核心品牌面。
- **吉祥物(師大獅)**是體育/學生事務的次品牌,不與正式校徽並列,不放 masthead。

---

## 素材與授權

- 本 repo 的識別素材整理自師大官方 VIS,僅供師大相關之設計使用。
- 正式輸出(尤其印刷)請以 **Pantone 色號**為準;學院色盤的 hex 為 CMYK 換算之近似 sRGB。
- 校徽與標準字的**原始向量檔**請向師大「公共事務中心 / 形象識別系統」索取。

## 重新產生規格(維護者)

主規格由 VIS PDF 萃取而成。若需重讀 PDF:

```bash
# 需要 poppler / MiKTeX 的 pdftoppm
pdftoppm -png -r 120 asset/NTNU_VIS_all_20240905.pdf _vis_render/p
```

`_vis_render/` 與 `*.pdf` 已列入 `.gitignore`。
