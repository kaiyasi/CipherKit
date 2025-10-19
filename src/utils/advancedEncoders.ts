/**
 * 進階編碼方法
 * 包含 Base62, Base100, Quoted-Printable, Punycode 等
 */

import { EncoderError, EncoderErrorType } from './errors';

// Base62 字符集
const BASE62_CHARSET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

/**
 * Base62 編碼
 * @param input 輸入字串
 * @returns Base62 編碼字串
 */
export function encodeBase62(input: string): string {
  if (!input) {
    throw new EncoderError('輸入不能為空', EncoderErrorType.INVALID_INPUT);
  }

  try {
    // 將字串轉換為 BigInt
    const bytes = new TextEncoder().encode(input);
    let num = BigInt(0);
    for (const byte of bytes) {
      num = num * BigInt(256) + BigInt(byte);
    }

    // 轉換為 Base62
    if (num === BigInt(0)) {
      return BASE62_CHARSET[0];
    }

    let result = '';
    while (num > 0) {
      result = BASE62_CHARSET[Number(num % BigInt(62))] + result;
      num = num / BigInt(62);
    }

    return result;
  } catch (error) {
    throw new EncoderError(
      `Base62 編碼失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}

/**
 * Base62 解碼
 * @param input Base62 編碼字串
 * @returns 解碼後的字串
 */
export function decodeBase62(input: string): string {
  if (!input) {
    throw new EncoderError('輸入不能為空', EncoderErrorType.INVALID_INPUT);
  }

  try {
    // 驗證輸入
    if (!/^[0-9A-Za-z]+$/.test(input)) {
      throw new Error('無效的 Base62 字串');
    }

    // 轉換為 BigInt
    let num = BigInt(0);
    for (const char of input) {
      const index = BASE62_CHARSET.indexOf(char);
      if (index === -1) {
        throw new Error(`無效字元: ${char}`);
      }
      num = num * BigInt(62) + BigInt(index);
    }

    // 轉換回字節
    const bytes: number[] = [];
    while (num > 0) {
      bytes.unshift(Number(num % BigInt(256)));
      num = num / BigInt(256);
    }

    return new TextDecoder().decode(new Uint8Array(bytes));
  } catch (error) {
    throw new EncoderError(
      `Base62 解碼失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}

/**
 * Base100 編碼（使用表情符號）
 * @param input 輸入字串
 * @returns Base100 編碼字串（表情符號）
 */
export function encodeBase100(input: string): string {
  if (!input) {
    throw new EncoderError('輸入不能為空', EncoderErrorType.INVALID_INPUT);
  }

  try {
    const bytes = new TextEncoder().encode(input);
    let result = '';

    for (const byte of bytes) {
      // 使用表情符號範圍 0x1F300-0x1F3FF
      // 將字節映射到表情符號
      const emoji = String.fromCodePoint(0x1F300 + byte);
      result += emoji;
    }

    return result;
  } catch (error) {
    throw new EncoderError(
      `Base100 編碼失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}

/**
 * Base100 解碼
 * @param input Base100 編碼字串（表情符號）
 * @returns 解碼後的字串
 */
export function decodeBase100(input: string): string {
  if (!input) {
    throw new EncoderError('輸入不能為空', EncoderErrorType.INVALID_INPUT);
  }

  try {
    const bytes: number[] = [];

    // 處理表情符號
    for (const char of input) {
      const codePoint = char.codePointAt(0);
      if (codePoint && codePoint >= 0x1F300 && codePoint <= 0x1F3FF) {
        bytes.push(codePoint - 0x1F300);
      }
    }

    return new TextDecoder().decode(new Uint8Array(bytes));
  } catch (error) {
    throw new EncoderError(
      `Base100 解碼失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}

/**
 * Quoted-Printable 編碼
 * @param input 輸入字串
 * @returns QP 編碼字串
 */
export function encodeQuotedPrintable(input: string): string {
  if (!input) {
    return '';
  }

  try {
    const bytes = new TextEncoder().encode(input);
    let result = '';
    let lineLength = 0;

    for (const byte of bytes) {
      // 可打印 ASCII 字符（33-126，排除 =）
      if ((byte >= 33 && byte <= 126 && byte !== 61) || byte === 32 || byte === 9) {
        result += String.fromCharCode(byte);
        lineLength++;
      } else {
        // 編碼為 =XX 格式
        result += '=' + byte.toString(16).toUpperCase().padStart(2, '0');
        lineLength += 3;
      }

      // 每行最多 76 字符
      if (lineLength >= 73) {
        result += '=\r\n';
        lineLength = 0;
      }
    }

    return result;
  } catch (error) {
    throw new EncoderError(
      `Quoted-Printable 編碼失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}

/**
 * Quoted-Printable 解碼
 * @param input QP 編碼字串
 * @returns 解碼後的字串
 */
export function decodeQuotedPrintable(input: string): string {
  if (!input) {
    return '';
  }

  try {
    // 移除軟換行
    let cleaned = input.replace(/=\r?\n/g, '');

    // 解碼 =XX 序列
    const bytes: number[] = [];
    let i = 0;
    while (i < cleaned.length) {
      if (cleaned[i] === '=' && i + 2 < cleaned.length) {
        const hex = cleaned.substring(i + 1, i + 3);
        bytes.push(parseInt(hex, 16));
        i += 3;
      } else {
        bytes.push(cleaned.charCodeAt(i));
        i++;
      }
    }

    return new TextDecoder().decode(new Uint8Array(bytes));
  } catch (error) {
    throw new EncoderError(
      `Quoted-Printable 解碼失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}

/**
 * Punycode 編碼（國際化域名）
 * @param input 輸入字串
 * @returns Punycode 編碼字串
 */
export function encodePunycode(input: string): string {
  if (!input) {
    return '';
  }

  try {
    // 使用瀏覽器內建的 URL API
    const url = new URL(`http://${input}`);
    return url.hostname;
  } catch {
    // 簡化實現：只處理 ASCII 部分
    const ascii = input.split('').filter(c => c.charCodeAt(0) < 128).join('');
    const nonAscii = input.split('').filter(c => c.charCodeAt(0) >= 128);

    if (nonAscii.length === 0) {
      return input;
    }

    return `xn--${ascii}${nonAscii.map(c => c.charCodeAt(0).toString(36)).join('')}`;
  }
}

/**
 * Punycode 解碼
 * @param input Punycode 編碼字串
 * @returns 解碼後的字串
 */
export function decodePunycode(input: string): string {
  if (!input) {
    return '';
  }

  try {
    // 使用瀏覽器內建的 URL API
    if (input.startsWith('xn--')) {
      const url = new URL(`http://${input}`);
      return url.hostname;
    }
    return input;
  } catch {
    return input;
  }
}

/**
 * HTML 實體編碼
 * @param input 輸入字串
 * @param useHex 是否使用十六進位（&#xXX; 格式），否則使用十進位
 * @returns HTML 實體編碼字串
 */
export function encodeHTMLEntities(input: string, useHex: boolean = false): string {
  if (!input) {
    return '';
  }

  try {
    return input.split('').map(char => {
      const code = char.charCodeAt(0);
      // 只編碼特殊字符和非 ASCII 字符
      if (code > 127 || '<>"&\''.includes(char)) {
        if (useHex) {
          return `&#x${code.toString(16).toUpperCase()};`;
        } else {
          return `&#${code};`;
        }
      }
      return char;
    }).join('');
  } catch (error) {
    throw new EncoderError(
      `HTML 實體編碼失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}

/**
 * HTML 實體解碼
 * @param input HTML 實體編碼字串
 * @returns 解碼後的字串
 */
export function decodeHTMLEntities(input: string): string {
  if (!input) {
    return '';
  }

  try {
    // 創建臨時 DOM 元素進行解碼
    const textarea = document.createElement('textarea');
    textarea.innerHTML = input;
    return textarea.value;
  } catch (error) {
    // 備用方案：手動解碼常見實體
    let result = input;
    result = result.replace(/&#x([0-9A-Fa-f]+);/g, (_, hex) =>
      String.fromCharCode(parseInt(hex, 16))
    );
    result = result.replace(/&#(\d+);/g, (_, dec) =>
      String.fromCharCode(parseInt(dec, 10))
    );
    result = result.replace(/&lt;/g, '<');
    result = result.replace(/&gt;/g, '>');
    result = result.replace(/&quot;/g, '"');
    result = result.replace(/&apos;/g, "'");
    result = result.replace(/&amp;/g, '&');
    return result;
  }
}

/**
 * Base45 編碼（用於COVID證書等）
 * @param input 輸入字串
 * @returns Base45 編碼字串
 */
export function encodeBase45(input: string): string {
  const CHARSET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:';

  if (!input) {
    return '';
  }

  try {
    const bytes = new TextEncoder().encode(input);
    let result = '';

    for (let i = 0; i < bytes.length; i += 2) {
      if (i + 1 < bytes.length) {
        const value = bytes[i] * 256 + bytes[i + 1];
        const c = value % 45;
        const d = Math.floor(value / 45) % 45;
        const e = Math.floor(value / 2025);
        result += CHARSET[c] + CHARSET[d] + CHARSET[e];
      } else {
        const value = bytes[i];
        const c = value % 45;
        const d = Math.floor(value / 45);
        result += CHARSET[c] + CHARSET[d];
      }
    }

    return result;
  } catch (error) {
    throw new EncoderError(
      `Base45 編碼失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}

/**
 * Base45 解碼
 * @param input Base45 編碼字串
 * @returns 解碼後的字串
 */
export function decodeBase45(input: string): string {
  const CHARSET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:';

  if (!input) {
    return '';
  }

  try {
    const bytes: number[] = [];

    for (let i = 0; i < input.length; i += 3) {
      if (i + 2 < input.length) {
        const c = CHARSET.indexOf(input[i]);
        const d = CHARSET.indexOf(input[i + 1]);
        const e = CHARSET.indexOf(input[i + 2]);

        if (c === -1 || d === -1 || e === -1) {
          throw new Error('無效的 Base45 字符');
        }

        const value = c + d * 45 + e * 2025;
        bytes.push(Math.floor(value / 256));
        bytes.push(value % 256);
      } else if (i + 1 < input.length) {
        const c = CHARSET.indexOf(input[i]);
        const d = CHARSET.indexOf(input[i + 1]);

        if (c === -1 || d === -1) {
          throw new Error('無效的 Base45 字符');
        }

        const value = c + d * 45;
        bytes.push(value);
      }
    }

    return new TextDecoder().decode(new Uint8Array(bytes));
  } catch (error) {
    throw new EncoderError(
      `Base45 解碼失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}
