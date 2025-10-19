/**
 * 統一編碼器導出
 * 整合所有編碼/解碼方法
 */

import { DecodeMethod, DecoderOptions } from '../types';

// 導入所有編碼器模組
import * as cryptoEncoders from './cryptoEncoders';
import * as advancedEncoders from './advancedEncoders';
import * as classicalCiphers from './classicalCiphers';
import { getMorseFlags, formatFlagMessage } from '../config/flags.config';

/**
 * 所有解碼器的統一接口
 */
export const allDecoders: Partial<Record<DecodeMethod, (input: string, options?: DecoderOptions) => string>> = {
  // 現代加密解碼
  'aes': (input, options) => {
    const key = options?.key || '';
    const mode = options?.mode || 'CBC';
    return cryptoEncoders.decryptAES(input, key, mode);
  },

  'des': (input, options) => {
    const key = options?.key || '';
    return cryptoEncoders.decryptDES(input, key);
  },

  '3des': (input, options) => {
    const key = options?.key || '';
    return cryptoEncoders.decryptTripleDES(input, key);
  },

  'rc4': (input, options) => {
    const key = options?.key || '';
    return cryptoEncoders.decryptRC4(input, key);
  },

  'rabbit': (input, options) => {
    const key = options?.key || '';
    return cryptoEncoders.decryptRabbit(input, key);
  },

  // 進階編碼解碼
  'base62': (input) => advancedEncoders.decodeBase62(input),
  'base100': (input) => advancedEncoders.decodeBase100(input),
  'base45': (input) => advancedEncoders.decodeBase45(input),
  'quoted-printable': (input) => advancedEncoders.decodeQuotedPrintable(input),
  'punycode': (input) => advancedEncoders.decodePunycode(input),
  'html': (input) => advancedEncoders.decodeHTMLEntities(input),

  // 古典密碼解碼
  'columnar': (input, options) => {
    const key = options?.key || '';
    return classicalCiphers.decryptColumnar(input, key);
  },

  'foursquare': (input, options) => {
    const key1 = options?.key1 || '';
    const key2 = options?.key2 || '';
    return classicalCiphers.decryptFourSquare(input, key1, key2);
  },

  'beaufort': (input, options) => {
    const key = options?.key || '';
    return classicalCiphers.encryptBeaufort(input, key); // 對稱加密
  },

  'autokey': (input, options) => {
    const key = options?.key || '';
    return classicalCiphers.decryptAutokey(input, key);
  },

  'polybius': (input) => classicalCiphers.decryptPolybius(input),
};

/**
 * 所有編碼器的統一接口
 */
export const allEncoders: Partial<Record<DecodeMethod, (input: string, options?: DecoderOptions) => string>> = {
  // 現代加密編碼
  'aes': (input, options) => {
    const key = options?.key || '';
    const mode = options?.mode || 'CBC';
    return cryptoEncoders.encryptAES(input, key, mode);
  },

  'des': (input, options) => {
    const key = options?.key || '';
    return cryptoEncoders.encryptDES(input, key);
  },

  '3des': (input, options) => {
    const key = options?.key || '';
    return cryptoEncoders.encryptTripleDES(input, key);
  },

  'rc4': (input, options) => {
    const key = options?.key || '';
    return cryptoEncoders.encryptRC4(input, key);
  },

  'rabbit': (input, options) => {
    const key = options?.key || '';
    return cryptoEncoders.encryptRabbit(input, key);
  },

  'hmac': (input, options) => {
    const key = options?.key || '';
    const algorithm = options?.algorithm || 'SHA256';
    return cryptoEncoders.calculateHMAC(input, key, algorithm);
  },

  // 進階編碼
  'base62': (input) => advancedEncoders.encodeBase62(input),
  'base100': (input) => advancedEncoders.encodeBase100(input),
  'base45': (input) => advancedEncoders.encodeBase45(input),
  'quoted-printable': (input) => advancedEncoders.encodeQuotedPrintable(input),
  'punycode': (input) => advancedEncoders.encodePunycode(input),
  'html': (input, options) => {
    const useHex = options?.useHex || false;
    return advancedEncoders.encodeHTMLEntities(input, useHex);
  },

  // 古典密碼編碼
  'columnar': (input, options) => {
    const key = options?.key || '';
    return classicalCiphers.encryptColumnar(input, key);
  },

  'foursquare': (input, options) => {
    const key1 = options?.key1 || '';
    const key2 = options?.key2 || '';
    return classicalCiphers.encryptFourSquare(input, key1, key2);
  },

  'beaufort': (input, options) => {
    const key = options?.key || '';
    return classicalCiphers.encryptBeaufort(input, key); // 對稱加密
  },

  'autokey': (input, options) => {
    const key = options?.key || '';
    return classicalCiphers.encryptAutokey(input, key);
  },

  'polybius': (input) => classicalCiphers.encryptPolybius(input),

  'bifid': (input, options) => {
    const key = options?.key || '';
    return classicalCiphers.encryptBifid(input, key);
  },
};

/**
 * 檢查是否支援指定的編碼方法
 */
export function isSupportedMethod(method: DecodeMethod, operation: 'encode' | 'decode'): boolean {
  if (operation === 'encode') {
    return method in allEncoders;
  } else {
    return method in allDecoders;
  }
}

/**
 * 取得所有支援的編碼方法
 */
export function getSupportedMethods(operation: 'encode' | 'decode'): DecodeMethod[] {
  if (operation === 'encode') {
    return Object.keys(allEncoders) as DecodeMethod[];
  } else {
    return Object.keys(allDecoders) as DecodeMethod[];
  }
}

/**
 * 執行編碼/解碼操作
 */
export function executeOperation(
  method: DecodeMethod,
  operation: 'encode' | 'decode',
  input: string,
  options?: DecoderOptions
): string {
  try {
    if (operation === 'encode') {
      const encoder = allEncoders[method];
      if (!encoder) {
        throw new Error(`不支援的編碼方法: ${method}`);
      }
      return encoder(input, options);
    } else {
      const decoder = allDecoders[method];
      if (!decoder) {
        throw new Error(`不支援的解碼方法: ${method}`);
      }
      return decoder(input, options);
    }
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error(`執行 ${operation} 操作失敗: ${String(error)}`);
  }
}
