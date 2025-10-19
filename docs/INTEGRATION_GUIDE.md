# 🔧 CipherKit 整合指南

## 📦 已完成的準備工作

### ✅ 新增的模組文件
```
src/
├── config/
│   └── flags.config.ts          # Flag 配置管理
├── utils/
│   ├── cryptoEncoders.ts        # 現代加密演算法
│   ├── advancedEncoders.ts      # 進階編碼方法
│   ├── classicalCiphers.ts      # 古典密碼
│   ├── autoDetect.ts            # 自動檢測功能
│   └── allEncoders.ts           # 統一編碼器接口
└── types/
    └── index.ts                 # 已更新類型定義
```

### ✅ 已更新的文件
- `package.json` - 添加 crypto-js 依賴
- `src/types/index.ts` - 擴展 DecodeMethod 類型到 60+ 種

---

## 🚀 快速整合步驟

### 第 1 步：安裝依賴

```bash
cd /mnt/data_pool_b/kaiyasi/CipherKit
npm install
```

這會安裝新增的 `crypto-js` 和 `@types/crypto-js` 依賴。

### 第 2 步：更新現有的 decoders.ts

在 `src/utils/decoders.ts` 開頭添加導入：

```typescript
// 導入新的編碼器模組
import { allDecoders, allEncoders } from './allEncoders';
import { getMorseFlags, formatFlagMessage } from '../config/flags.config';
```

然後在 decoders 物件中整合新方法：

```typescript
export const decoders: Record<DecodeMethod, (input: string, options?: any) => string> = {
  // 現有方法...

  // 整合新方法
  ...allDecoders,
};
```

### 第 3 步：更新現有的 encoders.ts

類似地更新 `src/utils/encoders.ts`：

```typescript
import { allEncoders } from './allEncoders';

export const encoders: Record<DecodeMethod, (input: string, options?: any) => string> = {
  // 現有方法...

  // 整合新方法
  ...allEncoders,
};
```

### 第 4 步：更新 Morse 解碼器以使用配置

在 `src/utils/decoders.ts` 或 `src/utils/morse.ts` 中：

```typescript
import { getMorseFlags, formatFlagMessage } from '../config/flags.config';

// 在 Morse 解碼邏輯中
const flags = getMorseFlags();
for (const flagConfig of flags) {
  if (cleanedInput.includes(flagConfig.trigger)) {
    return {
      morseCode: flagConfig.trigger,
      decodedText: formatFlagMessage(flagConfig.decoded, flagConfig.flag)
    };
  }
}
```

### 第 5 步：配置環境變數（可選）

創建 `.env` 文件：

```bash
# Flag 配置
VITE_ENABLE_FLAGS=true
VITE_FLAG_MESSAGE=恭喜你發現了隱藏的 flag！

# 自訂 Flag
VITE_FLAG_1=CTF{Custom_Flag_1}
VITE_FLAG_2=CTF{Custom_Flag_2}
```

---

## 📝 更新 UI 組件

### 更新 DecodePanel.tsx

添加新的編碼方法到選項列表：

```typescript
const methods: { value: DecodeMethod; label: string; category: string }[] = [
  // 現有方法...

  // 現代加密
  { value: 'aes', label: 'AES 加密', category: '現代加密' },
  { value: 'des', label: 'DES 加密', category: '現代加密' },
  { value: '3des', label: '3DES 加密', category: '現代加密' },
  { value: 'rc4', label: 'RC4 加密', category: '現代加密' },
  { value: 'rabbit', label: 'Rabbit 加密', category: '現代加密' },

  // 進階編碼
  { value: 'base62', label: 'Base62', category: '基礎編碼' },
  { value: 'base100', label: 'Base100 (表情符號)', category: '基礎編碼' },
  { value: 'base45', label: 'Base45', category: '基礎編碼' },
  { value: 'html', label: 'HTML 實體', category: '基礎編碼' },
  { value: 'quoted-printable', label: 'Quoted-Printable', category: '基礎編碼' },

  // 古典密碼
  { value: 'columnar', label: 'Columnar 移位', category: '古典密碼' },
  { value: 'foursquare', label: 'Four-square', category: '古典密碼' },
  { value: 'beaufort', label: 'Beaufort', category: '古典密碼' },
  { value: 'autokey', label: 'Autokey', category: '古典密碼' },
  { value: 'polybius', label: 'Polybius Square', category: '古典密碼' },
];
```

### 更新 SettingsPanel.tsx

為需要密鑰的方法添加輸入欄位：

```typescript
{/* AES 設定 */}
{selectedMethods.includes('aes') && (
  <div className="space-y-2">
    <label className="block text-sm font-medium">AES 密鑰</label>
    <input
      type="text"
      value={options.key || ''}
      onChange={(e) => setOptions({ ...options, key: e.target.value })}
      placeholder="輸入密鑰"
      className="w-full px-3 py-2 border rounded-lg"
    />
    <label className="block text-sm font-medium">加密模式</label>
    <select
      value={options.mode || 'CBC'}
      onChange={(e) => setOptions({ ...options, mode: e.target.value })}
      className="w-full px-3 py-2 border rounded-lg"
    >
      <option value="CBC">CBC</option>
      <option value="ECB">ECB</option>
      <option value="CTR">CTR</option>
      <option value="CFB">CFB</option>
      <option value="OFB">OFB</option>
    </select>
  </div>
)}

{/* Columnar 設定 */}
{selectedMethods.includes('columnar') && (
  <div className="space-y-2">
    <label className="block text-sm font-medium">Columnar 密鑰</label>
    <input
      type="text"
      value={options.key || ''}
      onChange={(e) => setOptions({ ...options, key: e.target.value })}
      placeholder="輸入密鑰（字母順序決定列排列）"
      className="w-full px-3 py-2 border rounded-lg"
    />
  </div>
)}

{/* Four-square 設定 */}
{selectedMethods.includes('foursquare') && (
  <div className="space-y-2">
    <label className="block text-sm font-medium">密鑰 1</label>
    <input
      type="text"
      value={options.key1 || ''}
      onChange={(e) => setOptions({ ...options, key1: e.target.value })}
      placeholder="第一個密鑰"
      className="w-full px-3 py-2 border rounded-lg"
    />
    <label className="block text-sm font-medium">密鑰 2</label>
    <input
      type="text"
      value={options.key2 || ''}
      onChange={(e) => setOptions({ ...options, key2: e.target.value })}
      placeholder="第二個密鑰"
      className="w-full px-3 py-2 border rounded-lg"
    />
  </div>
)}
```

---

## 🧪 測試新功能

### 測試 AES 加密

```typescript
// 在瀏覽器控制台或測試文件中
import { encryptAES, decryptAES } from './utils/cryptoEncoders';

const plaintext = 'Hello World';
const key = 'secret-key';

const encrypted = encryptAES(plaintext, key, 'CBC');
console.log('Encrypted:', encrypted);

const decrypted = decryptAES(encrypted, key, 'CBC');
console.log('Decrypted:', decrypted); // 應該輸出 "Hello World"
```

### 測試 Columnar 密碼

```typescript
import { encryptColumnar, decryptColumnar } from './utils/classicalCiphers';

const plaintext = 'HELLOWORLD';
const key = 'KEY';

const encrypted = encryptColumnar(plaintext, key);
console.log('Encrypted:', encrypted);

const decrypted = decryptColumnar(encrypted, key);
console.log('Decrypted:', decrypted); // 應該輸出 "HELLOWORLD"
```

---

## 📊 新增功能總覽

### 現代加密（7 種）
- AES (CBC/ECB/CTR/CFB/OFB)
- DES
- 3DES
- RC4
- Rabbit
- HMAC
- PBKDF2

### 進階編碼（6 種）
- Base62
- Base100（表情符號）
- Base45
- Quoted-Printable
- Punycode
- HTML Entities

### 古典密碼（6 種）
- Columnar Transposition
- Four-square
- Beaufort
- Autokey
- Polybius Square
- Bifid

### 輔助功能
- Flag 配置管理
- 自動檢測功能
- 統一編碼器接口

---

## ⚠️ 注意事項

1. **加密方法需要密鑰**：確保 UI 提供密鑰輸入欄位
2. **Four-square 需要兩個密鑰**：注意 UI 設計
3. **Flag 配置是可選的**：可以通過 `VITE_ENABLE_FLAGS=false` 停用
4. **類型安全**：所有新方法都有完整的 TypeScript 類型定義

---

## 🐛 常見問題

### Q: 執行 npm install 時出錯？
A: 確保 Node.js 版本 >= 16，並清除 node_modules：
```bash
rm -rf node_modules package-lock.json
npm install
```

### Q: crypto-js 導入錯誤？
A: 檢查 tsconfig.json 是否包含正確的模組解析設定。

### Q: 新方法在 UI 中沒有顯示？
A: 確保已更新 DecodePanel.tsx 中的 methods 陣列。

---

## 📚 參考文件

- [crypto-js 文檔](https://github.com/brix/crypto-js)
- [TypeScript 類型定義](./src/types/index.ts)
- [優化總結報告](./OPTIMIZATION_SUMMARY.md)
- [README.md](./README.md)

---

**整合完成後，CipherKit 將支援 74+ 種編碼/解密方法！** 🎉
