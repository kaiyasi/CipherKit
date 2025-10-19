# 變更日誌

本文件記錄 CipherKit 專案的所有重要變更。

格式基於 [Keep a Changelog](https://keepachangelog.com/zh-TW/1.0.0/)，
版本號遵循 [語意化版本](https://semver.org/lang/zh-TW/)。

## [未發布]

### 計劃中的功能
- [ ] 新增 RC4 流密碼編碼器
- [ ] 新增 AES 加密支援
- [ ] 實作批次檔案處理
- [ ] 新增匯出/匯入設定功能
- [ ] 多語言支援（英文、日文）

## [1.0.0] - 2025-10-19

### 🎉 初始發布

#### 新增 (Added)
- 🔐 **40+ 種編碼/解碼方法**
  - 基礎編碼：Base32/58/85/91、Hex、Binary、ASCII、URL
  - 古典密碼：Caesar、ROT13、Vigenère、Atbash、Rail Fence、Playfair、Affine
  - 程式語言編碼：Brainfuck、JSFuck、AAencode、Ook!
  - 隱寫術：Whitespace、Zero-width、圖片隱寫、音訊隱寫
  - 特殊編碼：Morse Code、DNA、Tap Code、Phonetic Code
  - 現代編碼：JWT 解析、Hash（MD5/SHA-1/256/512）
  - 傳統編碼：UUencode、XXencode

- 🎨 **現代化 UI**
  - React 19 + TypeScript + Vite 技術棧
  - Tailwind CSS 響應式設計
  - Material Tailwind、Headless UI、Heroicons 組件
  - Framer Motion 動畫效果
  - 深色/淺色主題切換

- 📁 **檔案處理功能**
  - 拖放式檔案上傳
  - React Dropzone 整合
  - 支援文字檔案和圖片處理

- 🎵 **音訊功能**
  - Morse Code 音訊生成
  - WAV 檔案分析
  - 音訊隱寫術支援

- 🖼️ **圖片處理**
  - LSB 隱寫術檢測
  - 圖片資料提取
  - 視覺化隱寫分析

- ⚡ **效能優化**
  - LRU 快取系統
  - 性能監控和指標收集
  - 延遲載入支援

- 📊 **使用者體驗**
  - 處理歷史記錄
  - 一鍵複製結果
  - 多方法同時處理
  - 參數化設定介面

- 🔒 **安全功能**
  - 完整的錯誤處理系統
  - 自訂錯誤類型
  - 輸入驗證機制

- 🧪 **測試覆蓋**
  - Jest 單元測試
  - React Testing Library
  - 測試覆蓋率報告

- 📖 **完整文檔**
  - 專業 README
  - 貢獻指南
  - 行為準則
  - 安全政策
  - API 文檔

#### 技術細節 (Technical)
- **前端框架**: React 19.1.0
- **建構工具**: Vite 6.3.5
- **樣式框架**: Tailwind CSS 3.4.1
- **狀態管理**: Context API + useReducer
- **類型系統**: TypeScript 5.x
- **測試框架**: Jest + React Testing Library
- **程式碼品質**: ESLint + Prettier

#### 組件架構
```
src/
├── components/      # 22 個 React 組件
│   ├── InputPanel.tsx
│   ├── OutputPanel.tsx
│   ├── DecodePanel.tsx
│   ├── SettingsPanel.tsx
│   ├── AudioPanel.tsx
│   ├── HashPanel.tsx
│   └── ...
├── utils/          # 14 個工具模組
│   ├── decoders.ts
│   ├── encoders.ts
│   ├── morse.ts
│   ├── cache.ts
│   ├── errors.ts
│   └── ...
└── store/          # 狀態管理
    ├── context.tsx
    ├── reducer.ts
    └── types.ts
```

---

## 版本類型說明

### 版本號格式：主版本號.次版本號.修訂號 (X.Y.Z)

- **主版本號 (X)**: 不相容的 API 變更
- **次版本號 (Y)**: 向下相容的功能新增
- **修訂號 (Z)**: 向下相容的錯誤修正

### 變更類型

- **新增 (Added)**: 新功能
- **變更 (Changed)**: 現有功能的變更
- **棄用 (Deprecated)**: 即將移除的功能
- **移除 (Removed)**: 已移除的功能
- **修復 (Fixed)**: 錯誤修正
- **安全 (Security)**: 安全性問題修正

---

## 發布說明

### 如何更新

#### 使用 npm

```bash
# 查看當前版本
npm list xzhiyouu-web

# 更新到最新版本
npm update xzhiyouu-web

# 安裝特定版本
npm install xzhiyouu-web@1.0.0
```

#### 從源碼更新

```bash
# 拉取最新變更
git pull origin main

# 安裝依賴
npm install

# 建構專案
npm run build
```

### 升級指南

#### 從 0.x 升級到 1.0.0

1. **備份資料**: 匯出重要的處理歷史
2. **更新依賴**: 執行 `npm install`
3. **檢查變更**: 閱讀本變更日誌
4. **測試功能**: 驗證常用功能正常運作

---

## 即將推出

### v1.1.0 (預計 2025-Q4)

#### 計劃功能
- 🔐 **加密演算法**
  - AES-128/192/256 加密
  - RC4 流密碼
  - DES/3DES 支援

- 🌐 **國際化**
  - 英文介面
  - 日文介面
  - 語言切換功能

- 📦 **批次處理**
  - 多檔案同時處理
  - 批次匯出功能
  - 處理佇列管理

- 💾 **資料管理**
  - 匯出/匯入設定
  - 自訂預設值
  - 工作區管理

- 🎨 **UI 改進**
  - 更多主題選項
  - 可自訂配色
  - 佈局個人化

### v1.2.0 (預計 2025-Q1)

#### 計劃功能
- 🔍 **進階分析**
  - 頻率分析
  - 模式識別
  - 自動偵測編碼類型

- 🤖 **智慧功能**
  - AI 輔助解碼
  - 自動嘗試多種方法
  - 智慧推薦

- 📱 **行動裝置優化**
  - PWA 支援
  - 離線功能
  - 觸控最佳化

---

## 貢獻者

感謝所有為 CipherKit 做出貢獻的開發者！

### 核心團隊
- [@kaiyasi](https://github.com/kaiyasi) - 專案創建者與維護者

### 貢獻者
（等待您的加入！）

---

## 支援

- 📖 **文檔**: [README.md](../README.md)
- 🐛 **問題回報**: [GitHub Issues](https://github.com/kaiyasi/CipherKit/issues)
- 💬 **社群討論**: [Discord](https://discord.gg/eRfGKepusP)
- 📧 **電子郵件**: [serelixstudio@gmail.com](mailto:serelixstudio@gmail.com)

---

## 授權

本專案採用 MIT 授權條款 - 詳見 [LICENSE](../LICENSE) 檔案

---

**最後更新**: 2025-10-19
**當前版本**: 1.0.0

[未發布]: https://github.com/kaiyasi/CipherKit/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/kaiyasi/CipherKit/releases/tag/v1.0.0
