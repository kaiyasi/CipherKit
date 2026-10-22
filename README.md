# 🔐 CipherKit

<div align="center">

  **現代化的編碼/解碼工具套件 - CTF 競賽與密碼學學習的最佳夥伴**

  [![License: KYL Open](https://img.shields.io/badge/License-KYL%20Open-blue.svg)](LICENSE)
  [![React](https://img.shields.io/badge/React-19.1.0-blue.svg)](https://reactjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)
  [![Vite](https://img.shields.io/badge/Vite-6.3.5-purple.svg)](https://vitejs.dev/)
  [![GitHub Stars](https://img.shields.io/github/stars/kaiyasi/CipherKit.svg)](https://github.com/kaiyasi/CipherKit/stargazers)

  [功能特色](#-功能特色) • [快速開始](#-快速開始) • [技術架構](#-技術架構) • [文檔](#-文檔) • [貢獻](#-貢獻)
</div>

---

## 🌟 關於 CipherKit

CipherKit 是一個專為 **CTF 競賽**、**密碼學學習** 和 **編碼轉換** 設計的現代化工具套件。採用 React 19 + TypeScript + Vite 技術棧，提供超過 **40 種編碼/解碼方法**，涵蓋古典密碼、現代編碼、隱寫術等多個領域。

### ✨ 功能特色

#### 🎯 豐富的編碼支援
- **基礎編碼** - Base32/58/85/91、Hex、Binary、ASCII、URL 編碼
- **古典密碼** - Caesar、ROT13、Vigenère、Atbash、Rail Fence、Playfair
- **現代編碼** - JWT 解析、Hash 計算（MD5/SHA-1/SHA-256/SHA-512）
- **隱寫術** - Whitespace、Zero-width、圖片隱寫、音訊隱寫
- **特殊編碼** - Morse Code、DNA 編碼、Tap Code、Phonetic Code
- **程式語言編碼** - Brainfuck、JSFuck、AAencode、Ook!
- **傳統編碼** - UUencode、XXencode

#### 🚀 強大的功能
- 🎨 **現代化 UI** - 基於 Tailwind CSS 的響應式設計
- 🌙 **深色模式** - 完整的明暗主題切換支援
- 📁 **檔案支援** - 拖放上傳、批次處理
- 🎵 **音訊處理** - Morse Code 音訊生成與解碼、WAV 分析
- 🖼️ **圖片處理** - 隱寫術檢測與資料提取
- ⚡ **效能優化** - LRU 快取、延遲載入、性能監控
- 📊 **歷史記錄** - 自動儲存處理歷史
- 🔒 **安全防護** - 完整的錯誤處理和輸入驗證

#### 💡 開發者友善
- 📝 **TypeScript** - 完整的類型安全
- 🧪 **單元測試** - Jest + React Testing Library
- 📦 **模組化架構** - 清晰的程式碼組織
- 🔧 **可擴充性** - 輕鬆新增自訂編碼器
- 📖 **完整文檔** - API 參考和使用範例

---

## 🏗️ 技術架構

### 核心技術棧

- **前端框架**: React 19.1.0 + React DOM
- **開發語言**: TypeScript 5.x
- **建構工具**: Vite 6.3.5
- **樣式框架**: Tailwind CSS 3.4.1
- **UI 組件**:
  - Headless UI 2.2.4
  - Material Tailwind 2.1.10
  - Heroicons 2.2.0
  - React Icons 5.5.0
- **動畫**: Framer Motion 12.12.2
- **狀態管理**: Context API + useReducer
- **測試框架**: Jest + React Testing Library

### 專案結構

```
CipherKit/
├── src/
│   ├── components/      # React 組件
│   │   ├── InputPanel.tsx
│   │   ├── OutputPanel.tsx
│   │   ├── DecodePanel.tsx
│   │   ├── SettingsPanel.tsx
│   │   ├── AudioPanel.tsx
│   │   ├── HashPanel.tsx
│   │   └── ...
│   ├── utils/          # 編碼/解碼工具
│   │   ├── decoders.ts
│   │   ├── encoders.ts
│   │   ├── morse.ts
│   │   ├── cache.ts
│   │   ├── errors.ts
│   │   └── __tests__/
│   ├── store/          # 狀態管理
│   │   ├── context.tsx
│   │   ├── reducer.ts
│   │   └── types.ts
│   ├── types/          # TypeScript 類型定義
│   ├── App.tsx         # 主應用組件
│   └── main.tsx        # 應用入口
├── public/             # 靜態資源
├── documentation/      # 完整文檔
└── package.json
```

---

## 🚀 快速開始

### 📋 系統需求

- **Node.js**: 16.x 或更高版本
- **npm**: 8.x 或更高版本（或使用 yarn/pnpm）
- **現代瀏覽器**: Chrome、Firefox、Safari、Edge（最新版本）

### 💻 安裝與運行

#### 1. 複製專案

```bash
git clone https://github.com/kaiyasi/CipherKit.git
cd CipherKit
```

#### 2. 安裝依賴

```bash
npm install
```

#### 3. 啟動開發伺服器

```bash
npm run dev
```

專案將在 `http://localhost:5173` 運行。

#### 4. 建構生產版本

```bash
npm run build
npm run preview  # 預覽生產版本
```

### 🎯 快速上手

1. **選擇編碼方法** - 從左側面板選擇一或多個編碼/解碼方法
2. **輸入資料** - 在輸入框貼上文字，或拖放檔案
3. **設定參數** - 根據選擇的方法調整相關設定（如 Caesar 偏移量）
4. **執行處理** - 點擊「解碼」或「編碼」按鈕
5. **查看結果** - 在右側輸出面板查看結果，可一鍵複製

---

## 📖 使用指南

### 基本編碼/解碼

```typescript
// 使用內建編碼器
import { encodeDNA, decodeDNA } from './utils/dnaEncoder';

// DNA 編碼
const encoded = encodeDNA('Hello, World!', '1');
console.log(encoded); // GTATGCGCGTATGCATGCAT...

// DNA 解碼
const decoded = decodeDNA(encoded, '1');
console.log(decoded); // "Hello, World!"
```

### 效能快取

```typescript
import { LRUCache } from './utils/cache';

// 建立快取實例
const cache = new LRUCache({
  enabled: true,
  maxSize: 100,
  ttl: 3600000 // 1 小時
});

// 快取編碼結果
cache.set('base64', inputText, encodedResult);

// 從快取取得結果
const cached = cache.get('base64', inputText);
```

### 錯誤處理

```typescript
import { EncoderError, EncoderErrorType } from './utils/errors';

try {
  const result = someEncoder(input);
} catch (error) {
  if (error instanceof EncoderError) {
    console.error(`錯誤類型: ${error.type}`);
    console.error(`錯誤訊息: ${error.message}`);
  }
}
```

### 性能監控

```typescript
import { metricsCollector } from './utils/metrics';

// 取得性能統計
const stats = metricsCollector.getStats();

// 取得特定方法的性能趨勢
const trend = metricsCollector.getTrend('base64', 'encodeTime', 10);
```

---

## 🎯 支援的編碼方法

### 🔤 基礎編碼（11 種）
| 編碼 | 說明 | 編碼 | 解碼 |
|------|------|------|------|
| Base64 | 標準 Base64 編碼 | ✅ | ✅ |
| Base32 | RFC 4648 Base32 | ✅ | ✅ |
| Base58 | Bitcoin 地址編碼 | ✅ | ✅ |
| Base85 | ASCII85 編碼 | ✅ | ✅ |
| Base91 | 高效 ASCII 編碼 | ✅ | ✅ |
| Hex | 十六進位編碼 | ✅ | ✅ |
| Binary | 二進位編碼 | ✅ | ✅ |
| ASCII | ASCII 碼轉換 | ✅ | ✅ |
| Decimal | 十進位編碼 | ✅ | ✅ |
| Unicode | Unicode 編碼 | ✅ | ✅ |
| URL Encode | URL 編碼 | ✅ | ✅ |

### 🔐 古典密碼（7 種）
| 密碼 | 說明 | 特殊設定 |
|------|------|----------|
| Caesar Cipher | 凱撒密碼 | 偏移量 (1-25) |
| ROT13 | 固定偏移 13 | 無 |
| Vigenère | 維吉尼亞密碼 | 金鑰字串 |
| Atbash | 反向字母表 | 無 |
| Rail Fence | 柵欄密碼 | 柵欄數量 |
| Playfair | Playfair 密碼 | 金鑰矩陣 |
| Affine | 仿射密碼 | a, b 參數 |

### 🎵 特殊編碼（6 種）
| 編碼 | 說明 | 特色功能 |
|------|------|----------|
| Morse Code | 摩斯密碼 | 音訊生成/解碼 |
| DNA Encoding | DNA 序列編碼 | 3 種編碼方案 |
| Tap Code | 敲擊碼 | 5×5 網格 |
| Phonetic Code | 音標編碼 | NATO/中文音標 |
| JWT Parser | JWT 令牌解析 | Header/Payload 解析 |
| Hash | 雜湊計算 | MD5/SHA-1/256/512 |

### 🖥️ 程式語言編碼（4 種）
| 編碼 | 說明 |
|------|------|
| Brainfuck | Brainfuck 程式語言 |
| JSFuck | JavaScript 混淆編碼 |
| AAencode | 日文表情符號 JS 編碼 |
| Ook! | Ook! 程式語言 |

### 🔍 隱寫術（4 種）
| 方法 | 說明 |
|------|------|
| Whitespace | 空白字元隱寫 |
| Zero-width | 零寬字元隱寫 |
| Image Stego | 圖片 LSB 隱寫 |
| Audio Stego | 音訊隱寫 |

### 📦 傳統編碼（2 種）
| 編碼 | 說明 |
|------|------|
| UUencode | Unix-to-Unix 編碼 |
| XXencode | XXencode 編碼 |

---

## 🔧 開發指南

### 執行測試

```bash
# 執行所有測試
npm test

# 執行測試覆蓋率
npm run test:coverage

# 監聽模式
npm run test:watch
```

### 程式碼品質

```bash
# ESLint 檢查
npm run lint

# 格式化程式碼
npm run format
```

### 新增自訂編碼器

1. 在 `src/utils/` 建立編碼器檔案
2. 實作 `encode` 和 `decode` 函數
3. 在 `src/utils/decoders.ts` 註冊
4. 在 `src/components/DecodePanel.tsx` 新增 UI 選項
5. 撰寫單元測試

範例：

```typescript
// src/utils/myEncoder.ts
export function encodeMyMethod(input: string): string {
  // 實作編碼邏輯
  return encoded;
}

export function decodeMyMethod(input: string): string {
  // 實作解碼邏輯
  return decoded;
}
```

---

## 📚 文檔

- 📖 [文檔中心](docs/README.md) - 完整文檔導覽
- 📖 [貢獻指南](docs/contributing.md) - 如何參與開發
- 📜 [行為準則](docs/code-of-conduct.md) - 社群準則
- 🔒 [安全政策](docs/security.md) - 安全性回報流程
- 📝 [變更日誌](docs/changelog.md) - 版本更新記錄
- 🚀 [優化報告](docs/OPTIMIZATION_SUMMARY.md) - 詳細優化內容
- 🔧 [整合指南](docs/INTEGRATION_GUIDE.md) - 功能整合教學

---

## 🤝 貢獻

我們歡迎各種形式的貢獻！請查看我們的 [貢獻指南](docs/contributing.md) 了解詳細資訊。

### 🌟 如何貢獻

1. 🍴 **Fork 專案**
2. 🌿 **建立功能分支**: `git checkout -b feature/amazing-encoder`
3. ✅ **提交變更**: `git commit -m 'feat: add amazing encoder'`
4. 📤 **推送分支**: `git push origin feature/amazing-encoder`
5. 🔀 **開啟 Pull Request**

### 📋 Commit 規範

```bash
feat: 新增功能
fix: 修復錯誤
docs: 文檔更新
style: 程式碼格式調整
refactor: 重構程式碼
test: 測試相關
chore: 建構工具或依賴更新
```

---

## 📄 授權條款

此專案採用 **KYL Open 授權條款** - 詳見 [LICENSE](LICENSE) 檔案

---

## 📞 支援與聯繫

### 🐛 問題回報與建議
- **GitHub Issues**: [問題回報](https://github.com/kaiyasi/CipherKit/issues)
- **GitHub Discussions**: [功能討論](https://github.com/kaiyasi/CipherKit/discussions)
- **安全問題**: 請參考 [安全政策](docs/security.md) 私下回報

### 🌐 社群交流
- **官方 Discord**: [加入社群](https://discord.gg/eRfGKepusP)
- **官方 Instagram**: [@serelix_studio](https://www.instagram.com/serelix_studio)
- **電子郵件**: [serelixstudio@gmail.com](mailto:serelixstudio@gmail.com)

---

## 🙏 致謝

感謝所有為此專案做出貢獻的開發者！

[![Contributors](https://contrib.rocks/image?repo=kaiyasi/CipherKit)](https://github.com/kaiyasi/CipherKit/graphs/contributors)

### 🛠️ 使用的開源專案

- [React](https://reactjs.org/) - UI 框架
- [TypeScript](https://www.typescriptlang.org/) - 類型系統
- [Vite](https://vitejs.dev/) - 建構工具
- [Tailwind CSS](https://tailwindcss.com/) - 樣式框架
- [Framer Motion](https://www.framer.com/motion/) - 動畫庫

---

## 📊 專案統計

![GitHub stars](https://img.shields.io/github/stars/kaiyasi/CipherKit?style=social)
![GitHub forks](https://img.shields.io/github/forks/kaiyasi/CipherKit?style=social)
![GitHub issues](https://img.shields.io/github/issues/kaiyasi/CipherKit)
![GitHub pull requests](https://img.shields.io/github/issues-pr/kaiyasi/CipherKit)

---

<div align="center">

**CipherKit by Serelix Studio — 編碼/解碼工具套件**

[⬆ 回到頂部](#-cipherkit)

</div>


See [LICENSING.md](LICENSING.md) for license scope, third-party exceptions, and earlier-version notices.
