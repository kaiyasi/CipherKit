/**
 * 自動檢測編碼類型
 * 智能識別輸入資料的編碼格式
 */

import { DecodeMethod } from '../types';

export interface DetectionResult {
  method: DecodeMethod;
  confidence: number; // 0-1 之間
  reason: string;
}

/**
 * 自動檢測編碼類型
 * @param input 輸入字串
 * @returns 檢測結果陣列（按信心度排序）
 */
export function autoDetectEncoding(input: string): DetectionResult[] {
  if (!input || input.trim().length === 0) {
    return [];
  }

  const results: DetectionResult[] = [];
  const trimmed = input.trim();

  // Base64 檢測
  if (/^[A-Za-z0-9+/]+=*$/.test(trimmed) && trimmed.length % 4 === 0) {
    const confidence = calculateBase64Confidence(trimmed);
    if (confidence > 0.5) {
      results.push({
        method: 'base64',
        confidence,
        reason: '符合 Base64 格式（A-Za-z0-9+/=）且長度為 4 的倍數'
      });
    }
  }

  // Hex 檢測
  if (/^[0-9A-Fa-f\s]+$/.test(trimmed)) {
    const cleanHex = trimmed.replace(/\s/g, '');
    if (cleanHex.length % 2 === 0 && cleanHex.length >= 2) {
      results.push({
        method: 'hex',
        confidence: 0.85,
        reason: '符合十六進位格式（0-9A-Fa-f）且長度為偶數'
      });
    }
  }

  // Binary 檢測
  if (/^[01\s]+$/.test(trimmed)) {
    const cleanBinary = trimmed.replace(/\s/g, '');
    if (cleanBinary.length % 8 === 0 && cleanBinary.length >= 8) {
      results.push({
        method: 'binary',
        confidence: 0.9,
        reason: '符合二進位格式（0-1）且長度為 8 的倍數'
      });
    }
  }

  // URL 編碼檢測
  if (/%[0-9A-Fa-f]{2}/.test(trimmed)) {
    const percentCount = (trimmed.match(/%/g) || []).length;
    const confidence = Math.min(percentCount / (trimmed.length / 10), 0.95);
    results.push({
      method: 'url',
      confidence,
      reason: '包含 URL 編碼字符（%XX）'
    });
  }

  // Morse Code 檢測
  if (/^[.\-\s/]+$/.test(trimmed)) {
    const morseChars = trimmed.match(/[.\-]/g)?.length || 0;
    if (morseChars > trimmed.length * 0.3) {
      results.push({
        method: 'morse',
        confidence: 0.8,
        reason: '包含摩斯密碼字符（.-）'
      });
    }
  }

  // Base32 檢測
  if (/^[A-Z2-7]+=*$/.test(trimmed) && trimmed.length % 8 === 0) {
    results.push({
      method: 'base32',
      confidence: 0.75,
      reason: '符合 Base32 格式（A-Z2-7=）且長度為 8 的倍數'
    });
  }

  // JWT 檢測
  const jwtPattern = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/;
  if (jwtPattern.test(trimmed)) {
    results.push({
      method: 'jwt',
      confidence: 0.95,
      reason: '符合 JWT 格式（三段式 Base64URL）'
    });
  }

  // HTML Entity 檢測
  if (/&#?\w+;/.test(trimmed)) {
    const entityCount = (trimmed.match(/&#?\w+;/g) || []).length;
    const confidence = Math.min(entityCount / 5, 0.9);
    results.push({
      method: 'html',
      confidence,
      reason: '包含 HTML 實體（&xxx; 或 &#xxx;）'
    });
  }

  // Unicode 編碼檢測
  if (/\\u[0-9A-Fa-f]{4}/.test(trimmed) || /\\x[0-9A-Fa-f]{2}/.test(trimmed)) {
    results.push({
      method: 'unicode',
      confidence: 0.85,
      reason: '包含 Unicode 轉義序列（\\uXXXX 或 \\xXX）'
    });
  }

  // ROT13 檢測（啟發式）
  if (/^[A-Za-z\s]+$/.test(trimmed) && trimmed.length > 10) {
    const rot13Confidence = detectROT13(trimmed);
    if (rot13Confidence > 0.3) {
      results.push({
        method: 'rot13',
        confidence: rot13Confidence,
        reason: '可能是 ROT13 編碼（基於字母頻率分析）'
      });
    }
  }

  // Caesar 密碼檢測
  if (/^[A-Za-z\s]+$/.test(trimmed) && trimmed.length > 10) {
    const caesarResult = detectCaesar(trimmed);
    if (caesarResult.confidence > 0.3) {
      results.push({
        method: 'caesar',
        confidence: caesarResult.confidence,
        reason: `可能是 Caesar 密碼（建議偏移: ${caesarResult.shift}）`
      });
    }
  }

  // Brainfuck 檢測
  if (/^[><+\-.,\[\]]+$/.test(trimmed)) {
    const bfChars = trimmed.match(/[><+\-.,\[\]]/g)?.length || 0;
    if (bfChars > trimmed.length * 0.8) {
      results.push({
        method: 'brainfuck',
        confidence: 0.9,
        reason: '包含 Brainfuck 字符（><+-.,[]）'
      });
    }
  }

  // Whitespace 編碼檢測
  if (/^[\s\t\n]+$/.test(trimmed)) {
    results.push({
      method: 'whitespace',
      confidence: 0.8,
      reason: '僅包含空白字符（空格、Tab、換行）'
    });
  }

  // Zero-width 檢測
  if (/[\u200B-\u200D\uFEFF]/.test(trimmed)) {
    results.push({
      method: 'zero-width',
      confidence: 0.9,
      reason: '包含零寬字符'
    });
  }

  // UUencode 檢測
  if (/^begin \d{3} .+\n[!-`]+\n`\nend$/m.test(trimmed)) {
    results.push({
      method: 'uuencode',
      confidence: 0.95,
      reason: '符合 UUencode 格式（begin...end）'
    });
  }

  // Base58 檢測（Bitcoin）
  if (/^[123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz]+$/.test(trimmed)) {
    // 排除常見的 Base64 模式
    if (!/[0OIl+/=]/.test(trimmed) && trimmed.length > 20) {
      results.push({
        method: 'base58',
        confidence: 0.65,
        reason: '符合 Base58 字符集（無 0OIl）'
      });
    }
  }

  // MD5 Hash 檢測
  if (/^[a-fA-F0-9]{32}$/.test(trimmed)) {
    results.push({
      method: 'hash',
      confidence: 0.9,
      reason: '符合 MD5 格式（32 位十六進位）'
    });
  }

  // SHA Hash 檢測
  if (/^[a-fA-F0-9]{40}$/.test(trimmed)) {
    results.push({
      method: 'hash',
      confidence: 0.9,
      reason: '符合 SHA-1 格式（40 位十六進位）'
    });
  }

  if (/^[a-fA-F0-9]{64}$/.test(trimmed)) {
    results.push({
      method: 'hash',
      confidence: 0.9,
      reason: '符合 SHA-256 格式（64 位十六進位）'
    });
  }

  // 按信心度排序
  results.sort((a, b) => b.confidence - a.confidence);

  return results.slice(0, 5); // 返回前 5 個最可能的結果
}

/**
 * 計算 Base64 信心度
 */
function calculateBase64Confidence(input: string): number {
  let confidence = 0.6; // 基礎信心度

  // 檢查填充（padding）
  const paddingMatch = input.match(/=+$/);
  if (paddingMatch) {
    const paddingLength = paddingMatch[0].length;
    if (paddingLength <= 2) {
      confidence += 0.2;
    }
  } else if (input.length % 4 === 0) {
    confidence += 0.1;
  }

  // 檢查字符分布
  const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  const validChars = input.replace(/=/g, '').split('').filter(c => charset.includes(c)).length;
  const ratio = validChars / (input.length - (paddingMatch?.length || 0));

  if (ratio > 0.95) {
    confidence += 0.1;
  }

  return Math.min(confidence, 0.95);
}

/**
 * 檢測 ROT13
 */
function detectROT13(input: string): number {
  // 嘗試 ROT13 解碼並檢查結果的可讀性
  const decoded = input.split('').map(char => {
    if (char.match(/[a-z]/i)) {
      const code = char.charCodeAt(0);
      const isUpperCase = code >= 65 && code <= 90;
      const base = isUpperCase ? 65 : 97;
      return String.fromCharCode((code - base + 13) % 26 + base);
    }
    return char;
  }).join('');

  // 檢查常見英文單詞
  const commonWords = ['the', 'and', 'for', 'are', 'but', 'not', 'you', 'all', 'can', 'her', 'was', 'one', 'our', 'out', 'day'];
  const lowerDecoded = decoded.toLowerCase();

  let wordCount = 0;
  for (const word of commonWords) {
    if (lowerDecoded.includes(word)) {
      wordCount++;
    }
  }

  return Math.min(wordCount / 5, 0.9);
}

/**
 * 檢測 Caesar 密碼
 */
function detectCaesar(input: string): { confidence: number; shift: number } {
  const englishFreq = {
    'e': 12.7, 't': 9.1, 'a': 8.2, 'o': 7.5, 'i': 7.0,
    'n': 6.7, 's': 6.3, 'h': 6.1, 'r': 6.0, 'd': 4.3
  };

  let bestShift = 0;
  let bestScore = 0;

  // 嘗試所有可能的偏移
  for (let shift = 1; shift < 26; shift++) {
    const decoded = input.split('').map(char => {
      if (char.match(/[a-z]/i)) {
        const code = char.charCodeAt(0);
        const isUpperCase = code >= 65 && code <= 90;
        const base = isUpperCase ? 65 : 97;
        return String.fromCharCode((code - base - shift + 26) % 26 + base);
      }
      return char;
    }).join('');

    // 計算字母頻率
    const freq: { [key: string]: number } = {};
    const letters = decoded.toLowerCase().match(/[a-z]/g) || [];

    for (const letter of letters) {
      freq[letter] = (freq[letter] || 0) + 1;
    }

    // 計算與英文頻率的相似度
    let score = 0;
    for (const [letter, expectedFreq] of Object.entries(englishFreq)) {
      const actualFreq = (freq[letter] || 0) / letters.length * 100;
      score += Math.abs(expectedFreq - actualFreq);
    }

    // 分數越低越好（差異越小）
    if (score < bestScore || bestShift === 0) {
      bestScore = score;
      bestShift = shift;
    }
  }

  // 轉換分數為信心度（0-1）
  const confidence = Math.max(0, 1 - bestScore / 100);

  return { confidence, shift: bestShift };
}

/**
 * 批次檢測並嘗試解碼
 * @param input 輸入字串
 * @returns 所有可能的解碼結果
 */
export async function tryAllDecodings(input: string): Promise<Array<{
  method: DecodeMethod;
  result: string;
  confidence: number;
}>> {
  const detections = autoDetectEncoding(input);
  const results: Array<{ method: DecodeMethod; result: string; confidence: number }> = [];

  // 動態導入解碼器
  const decodersModule = await import('./decoders');

  for (const detection of detections) {
    try {
      // 這裡應該調用對應的解碼函數
      // 實際實現需要根據你的解碼器結構調整
      results.push({
        method: detection.method,
        result: `[偵測到 ${detection.method}，信心度: ${(detection.confidence * 100).toFixed(0)}%]`,
        confidence: detection.confidence
      });
    } catch (error) {
      // 解碼失敗，跳過
      console.warn(`Failed to decode with ${detection.method}:`, error);
    }
  }

  return results;
}

/**
 * 判斷字串是否可能是純文本
 */
export function isProbablyPlainText(input: string): boolean {
  // 檢查是否包含大量可打印字符
  const printable = input.match(/[\x20-\x7E\u4E00-\u9FFF]/g) || [];
  const ratio = printable.length / input.length;

  return ratio > 0.9;
}

/**
 * 檢測字串的熵（隨機性）
 */
export function calculateEntropy(input: string): number {
  const freq: { [key: string]: number } = {};

  for (const char of input) {
    freq[char] = (freq[char] || 0) + 1;
  }

  let entropy = 0;
  const length = input.length;

  for (const count of Object.values(freq)) {
    const probability = count / length;
    entropy -= probability * Math.log2(probability);
  }

  return entropy;
}
