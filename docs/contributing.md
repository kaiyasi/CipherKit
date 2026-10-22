# 貢獻指南

感謝您對 CipherKit 專案的關注與支持！為確保所有貢獻能順利整合並維持高品質，我們制定以下貢獻流程與準則。

## 🤝 參與方式

您可以透過以下方式貢獻本專案：
- 🔧 提交程式碼改進（新增功能、修正錯誤、效能優化等）
- 📚 改善文件內容（README、教學文件、註解等）
- 🐛 回報問題與提出改進建議
- 🧪 協助測試、驗證或翻譯
- 🎨 改善 UI/UX 設計
- 📖 新增編碼/解碼方法

在提交前，請先閱讀本文件與專案的 [行為準則](code-of-conduct.md)。

## 🐛 回報問題（Issues）

若發現錯誤、漏洞或使用疑慮，請先確認以下事項：

1. ✅ 已搜尋過現有討論，確定問題尚未被提出
2. 📝 提供明確的重現步驟、環境資訊與錯誤訊息
3. 🔒 若為安全性問題，**請勿公開發佈**，改以電子郵件方式通報

### 問題回報範本

```markdown
### 問題描述
（清楚描述遇到的問題）

### 重現步驟
1. 選擇編碼方法：…
2. 輸入資料：…
3. 執行操作：…
4. 觀察到的錯誤：…

### 預期結果
（說明您認為應該出現的正確行為）

### 實際結果
（附上錯誤訊息或截圖）

### 環境資訊
- 作業系統：
- 瀏覽器及版本：
- Node.js 版本：
- CipherKit 版本：
```

## 🔄 提交變更（Pull Requests）

### 1. Fork 與分支

- 請先 Fork 本專案至您的帳號
- 建立新分支進行開發：`feature/<描述>` 或 `fix/<描述>`
  - 例：`feature/add-rc4-encoder` 或 `fix/base64-decode-error`

### 2. Commit 規範

每次提交訊息應簡潔且具描述性，建議格式如下：

```bash
feat: 新增 RC4 編碼器
fix: 修正 Base64 解碼錯誤
docs: 更新 API 說明文件
refactor: 重構解碼器模組
style: 調整程式碼格式
test: 新增 DNA 編碼器單元測試
chore: 更新依賴套件
perf: 優化 LRU 快取效能
```

請避免使用「update」「change」等無意義訊息。

### 3. Pull Request 說明

開啟 PR 時，請於描述中包含：
- 🎯 變更目的與背景
- 📋 主要修改項目
- ✅ 驗證方式或測試結果
- 🔍 影響範圍（是否改動核心功能）
- 🔗 相關 Issue 編號（如適用）
- 📸 截圖或示範影片（若涉及 UI 變更）

## 📝 程式風格

為保持一致性，請遵循以下格式規範：

| 語言 | 標準 | 工具 |
|------|------|------|
| TypeScript | ESLint + Prettier | ESLint, Prettier |
| React | React Best Practices | ESLint React Plugin |
| CSS / Tailwind | Tailwind Best Practices | Prettier |
| Markdown / 文件 | UTF-8, 每行 ≤ 100 字元 | markdownlint |

### 程式碼品質檢查

```bash
# TypeScript/React
npm run lint          # ESLint 檢查
npm run format        # Prettier 格式化

# 測試
npm test              # 執行所有測試
npm run test:coverage # 測試覆蓋率
```

### TypeScript 編碼規範

```typescript
// ✅ 好的做法
interface EncoderOptions {
  encoding: 'utf8' | 'ascii' | 'binary';
  strict?: boolean;
}

export function encodeData(input: string, options: EncoderOptions): string {
  // 清晰的類型定義
  const result: string = processInput(input, options);
  return result;
}

// ❌ 避免的做法
export function encodeData(input: any, options: any): any {
  // 不要使用 any 類型
  return someProcessing(input, options);
}
```

### React 組件規範

```typescript
// ✅ 好的做法
interface PanelProps {
  title: string;
  onSubmit: (data: string) => void;
  isLoading?: boolean;
}

export const Panel: React.FC<PanelProps> = ({ title, onSubmit, isLoading = false }) => {
  const handleSubmit = useCallback((data: string) => {
    onSubmit(data);
  }, [onSubmit]);

  return (
    <div className="panel">
      <h2>{title}</h2>
      {/* 組件內容 */}
    </div>
  );
};

// ❌ 避免的做法
export const Panel = (props: any) => {
  return <div>{props.children}</div>;
};
```

## 🧪 測試與驗證

- 若您的變更涉及邏輯或功能修改，請新增或更新對應的測試案例
- 所有測試應能通過本地測試指令
- 測試覆蓋率應維持在 80% 以上

### 測試指令

```bash
# 執行所有測試
npm test

# 監聽模式（開發時使用）
npm run test:watch

# 測試覆蓋率報告
npm run test:coverage

# 執行特定測試
npm test -- dnaEncoder.test.ts
```

### 撰寫測試範例

```typescript
// src/utils/__tests__/myEncoder.test.ts
import { describe, it, expect } from '@jest/globals';
import { encodeMyMethod, decodeMyMethod } from '../myEncoder';

describe('MyEncoder', () => {
  describe('encoding', () => {
    it('should encode simple text correctly', () => {
      const input = 'Hello';
      const expected = 'EncodedHello';
      expect(encodeMyMethod(input)).toBe(expected);
    });

    it('should handle empty string', () => {
      expect(encodeMyMethod('')).toBe('');
    });

    it('should throw error for invalid input', () => {
      expect(() => encodeMyMethod(null as any)).toThrow();
    });
  });

  describe('decoding', () => {
    it('should decode encoded text correctly', () => {
      const encoded = 'EncodedHello';
      const expected = 'Hello';
      expect(decodeMyMethod(encoded)).toBe(expected);
    });

    it('should be reversible', () => {
      const original = 'Test data';
      const encoded = encodeMyMethod(original);
      const decoded = decodeMyMethod(encoded);
      expect(decoded).toBe(original);
    });
  });
});
```

## 🛠️ 開發環境設定

### 快速開始

```bash
# 1. Fork 並複製專案
git clone https://github.com/YOUR_USERNAME/CipherKit.git
cd CipherKit

# 2. 新增上游遠端
git remote add upstream https://github.com/kaiyasi/CipherKit.git

# 3. 安裝依賴
npm install

# 4. 建立功能分支
git checkout -b feature/my-new-feature

# 5. 啟動開發伺服器
npm run dev
```

### 本地開發

```bash
# 啟動開發伺服器（熱重載）
npm run dev

# 建構生產版本
npm run build

# 預覽生產版本
npm run preview

# 程式碼檢查
npm run lint

# 自動修正程式碼問題
npm run lint -- --fix
```

### 保持分支更新

```bash
# 同步上游變更
git fetch upstream
git checkout main
git merge upstream/main

# 將變更合併到功能分支
git checkout feature/my-new-feature
git rebase main
```

## 📖 新增編碼器指南

### 1. 建立編碼器檔案

在 `src/utils/` 建立新的編碼器檔案：

```typescript
// src/utils/rc4Encoder.ts
import { EncoderError, EncoderErrorType } from './errors';

/**
 * RC4 流密碼編碼
 * @param input 輸入文字
 * @param key 加密金鑰
 * @returns 編碼後的十六進位字串
 */
export function encodeRC4(input: string, key: string): string {
  if (!input) {
    throw new EncoderError('輸入不能為空', EncoderErrorType.INVALID_INPUT);
  }
  if (!key) {
    throw new EncoderError('金鑰不能為空', EncoderErrorType.INVALID_INPUT);
  }

  // 實作 RC4 編碼邏輯
  const keySchedule = initializeKeySchedule(key);
  const encrypted = performRC4(input, keySchedule);
  return toHex(encrypted);
}

/**
 * RC4 流密碼解碼
 * @param input 十六進位編碼字串
 * @param key 解密金鑰
 * @returns 解碼後的原始文字
 */
export function decodeRC4(input: string, key: string): string {
  if (!input) {
    throw new EncoderError('輸入不能為空', EncoderErrorType.INVALID_INPUT);
  }
  if (!key) {
    throw new EncoderError('金鑰不能為空', EncoderErrorType.INVALID_INPUT);
  }

  // 實作 RC4 解碼邏輯
  const encrypted = fromHex(input);
  const keySchedule = initializeKeySchedule(key);
  return performRC4(encrypted, keySchedule);
}

// 私有輔助函數
function initializeKeySchedule(key: string): number[] {
  // KSA 實作
}

function performRC4(data: string, keySchedule: number[]): string {
  // PRGA 實作
}

function toHex(data: string): string {
  // 轉換為十六進位
}

function fromHex(hex: string): string {
  // 從十六進位轉換
}
```

### 2. 註冊編碼器

在 `src/utils/decoders.ts` 註冊新編碼器：

```typescript
import { encodeRC4, decodeRC4 } from './rc4Encoder';

export const decoders: Record<DecodeMethod, (input: string, options?: any) => string> = {
  // ... 現有編碼器
  'rc4': (input: string, options?: { key?: string }) => {
    const key = options?.key || '';
    return decodeRC4(input, key);
  },
};

export const encoders: Record<DecodeMethod, (input: string, options?: any) => string> = {
  // ... 現有編碼器
  'rc4': (input: string, options?: { key?: string }) => {
    const key = options?.key || '';
    return encodeRC4(input, key);
  },
};
```

### 3. 更新 UI

在 `src/components/DecodePanel.tsx` 新增選項：

```typescript
const methods: { value: DecodeMethod; label: string; category: string }[] = [
  // ... 現有方法
  { value: 'rc4', label: 'RC4 加密', category: '古典密碼' },
];
```

在 `src/components/SettingsPanel.tsx` 新增設定：

```typescript
{selectedMethods.includes('rc4') && (
  <div className="space-y-2">
    <label className="block text-sm font-medium">RC4 金鑰</label>
    <input
      type="text"
      value={options.rc4Key || ''}
      onChange={(e) => setOptions({ ...options, rc4Key: e.target.value })}
      placeholder="輸入加密金鑰"
      className="w-full px-3 py-2 border rounded-lg"
    />
  </div>
)}
```

### 4. 撰寫測試

建立測試檔案 `src/utils/__tests__/rc4Encoder.test.ts`：

```typescript
import { describe, it, expect } from '@jest/globals';
import { encodeRC4, decodeRC4 } from '../rc4Encoder';

describe('RC4 Encoder', () => {
  const testKey = 'SecretKey';

  it('should encode and decode correctly', () => {
    const original = 'Hello, World!';
    const encoded = encodeRC4(original, testKey);
    const decoded = decodeRC4(encoded, testKey);
    expect(decoded).toBe(original);
  });

  it('should throw error for empty input', () => {
    expect(() => encodeRC4('', testKey)).toThrow();
  });

  it('should throw error for empty key', () => {
    expect(() => encodeRC4('data', '')).toThrow();
  });
});
```

### 5. 更新文檔

在 `README.md` 的支援編碼方法表格中新增：

```markdown
| RC4 | RC4 流密碼 | 金鑰字串 |
```

## 📄 授權與貢獻歸屬

所有貢獻皆將遵循專案主要授權條款（見 [LICENSE](../LICENSE)）。
提交 Pull Request 即代表您同意授予專案維護者使用與再發佈該內容的權利。
我們會在貢獻記錄與發布說明中感謝所有貢獻者。

### 貢獻者協議

- ✅ 您確認擁有所提交程式碼的著作權
- ✅ 您同意將貢獻內容以 KYL Open 授權釋出
- ✅ 您理解貢獻可能被修改或重新整合
- ✅ 您的貢獻不侵犯任何第三方的智慧財產權

## 📞 聯繫與支援

若您有任何疑問、建議或需要私下通報問題，請聯繫：

- 📧 **電子郵件**：[serelixstudio@gmail.com](mailto:serelixstudio@gmail.com)
- 💬 **官方社群**：[Discord](https://discord.gg/eRfGKepusP)
- 🐛 **問題回報**：[GitHub Issues](https://github.com/kaiyasi/CipherKit/issues)
- 💡 **功能討論**：[GitHub Discussions](https://github.com/kaiyasi/CipherKit/discussions)

### 回應時間

- **一般問題**: 48 小時內回覆
- **安全性問題**: 24 小時內回覆
- **Pull Request 審查**: 72 小時內初步回覆

## 🙏 感謝您的貢獻

每一位貢獻者都是 CipherKit 成長的一部分。
感謝您願意投入時間與心力，讓這個專案更好。

### 貢獻者名單

我們會在以下地方感謝所有貢獻者：
- 專案 README.md
- 發布說明
- GitHub Contributors 頁面
- 年度貢獻者報告

---

::: tip 開始貢獻
準備好開始貢獻了嗎？Fork 專案並提交您的第一個 Pull Request 吧！
:::
