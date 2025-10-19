/**
 * 現代加密演算法編碼器
 * 支援 AES, DES, RC4, Rabbit 等加密方法
 */

import { EncoderError, EncoderErrorType } from './errors';
import CryptoJS from 'crypto-js';

/**
 * AES 加密
 * @param input 明文
 * @param key 密鑰
 * @param mode 加密模式 (CBC, ECB, CTR, CFB, OFB)
 * @returns 加密後的 Base64 字串
 */
export function encryptAES(
  input: string,
  key: string,
  mode: 'CBC' | 'ECB' | 'CTR' | 'CFB' | 'OFB' = 'CBC'
): string {
  if (!input) {
    throw new EncoderError('輸入不能為空', EncoderErrorType.INVALID_INPUT);
  }
  if (!key) {
    throw new EncoderError('密鑰不能為空', EncoderErrorType.INVALID_INPUT);
  }

  try {
    let encrypted;
    const keyHash = CryptoJS.SHA256(key);

    switch (mode) {
      case 'ECB':
        encrypted = CryptoJS.AES.encrypt(input, keyHash, {
          mode: CryptoJS.mode.ECB,
          padding: CryptoJS.pad.Pkcs7
        });
        break;
      case 'CTR':
        encrypted = CryptoJS.AES.encrypt(input, keyHash, {
          mode: CryptoJS.mode.CTR,
          padding: CryptoJS.pad.NoPadding
        });
        break;
      case 'CFB':
        encrypted = CryptoJS.AES.encrypt(input, keyHash, {
          mode: CryptoJS.mode.CFB,
          padding: CryptoJS.pad.NoPadding
        });
        break;
      case 'OFB':
        encrypted = CryptoJS.AES.encrypt(input, keyHash, {
          mode: CryptoJS.mode.OFB,
          padding: CryptoJS.pad.NoPadding
        });
        break;
      default: // CBC
        encrypted = CryptoJS.AES.encrypt(input, keyHash, {
          mode: CryptoJS.mode.CBC,
          padding: CryptoJS.pad.Pkcs7
        });
    }

    return encrypted.toString();
  } catch (error) {
    throw new EncoderError(
      `AES 加密失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}

/**
 * AES 解密
 * @param input 密文 (Base64)
 * @param key 密鑰
 * @param mode 加密模式
 * @returns 解密後的明文
 */
export function decryptAES(
  input: string,
  key: string,
  mode: 'CBC' | 'ECB' | 'CTR' | 'CFB' | 'OFB' = 'CBC'
): string {
  if (!input) {
    throw new EncoderError('輸入不能為空', EncoderErrorType.INVALID_INPUT);
  }
  if (!key) {
    throw new EncoderError('密鑰不能為空', EncoderErrorType.INVALID_INPUT);
  }

  try {
    const keyHash = CryptoJS.SHA256(key);
    let decrypted;

    switch (mode) {
      case 'ECB':
        decrypted = CryptoJS.AES.decrypt(input, keyHash, {
          mode: CryptoJS.mode.ECB,
          padding: CryptoJS.pad.Pkcs7
        });
        break;
      case 'CTR':
        decrypted = CryptoJS.AES.decrypt(input, keyHash, {
          mode: CryptoJS.mode.CTR,
          padding: CryptoJS.pad.NoPadding
        });
        break;
      case 'CFB':
        decrypted = CryptoJS.AES.decrypt(input, keyHash, {
          mode: CryptoJS.mode.CFB,
          padding: CryptoJS.pad.NoPadding
        });
        break;
      case 'OFB':
        decrypted = CryptoJS.AES.decrypt(input, keyHash, {
          mode: CryptoJS.mode.OFB,
          padding: CryptoJS.pad.NoPadding
        });
        break;
      default: // CBC
        decrypted = CryptoJS.AES.decrypt(input, keyHash, {
          mode: CryptoJS.mode.CBC,
          padding: CryptoJS.pad.Pkcs7
        });
    }

    const result = decrypted.toString(CryptoJS.enc.Utf8);
    if (!result) {
      throw new Error('解密結果為空，可能是密鑰錯誤');
    }
    return result;
  } catch (error) {
    throw new EncoderError(
      `AES 解密失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}

/**
 * DES 加密
 * @param input 明文
 * @param key 密鑰
 * @returns 加密後的 Base64 字串
 */
export function encryptDES(input: string, key: string): string {
  if (!input) {
    throw new EncoderError('輸入不能為空', EncoderErrorType.INVALID_INPUT);
  }
  if (!key) {
    throw new EncoderError('密鑰不能為空', EncoderErrorType.INVALID_INPUT);
  }

  try {
    const keyHash = CryptoJS.MD5(key).toString().substring(0, 8);
    const encrypted = CryptoJS.DES.encrypt(input, CryptoJS.enc.Utf8.parse(keyHash), {
      mode: CryptoJS.mode.ECB,
      padding: CryptoJS.pad.Pkcs7
    });
    return encrypted.toString();
  } catch (error) {
    throw new EncoderError(
      `DES 加密失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}

/**
 * DES 解密
 * @param input 密文 (Base64)
 * @param key 密鑰
 * @returns 解密後的明文
 */
export function decryptDES(input: string, key: string): string {
  if (!input) {
    throw new EncoderError('輸入不能為空', EncoderErrorType.INVALID_INPUT);
  }
  if (!key) {
    throw new EncoderError('密鑰不能為空', EncoderErrorType.INVALID_INPUT);
  }

  try {
    const keyHash = CryptoJS.MD5(key).toString().substring(0, 8);
    const decrypted = CryptoJS.DES.decrypt(input, CryptoJS.enc.Utf8.parse(keyHash), {
      mode: CryptoJS.mode.ECB,
      padding: CryptoJS.pad.Pkcs7
    });
    const result = decrypted.toString(CryptoJS.enc.Utf8);
    if (!result) {
      throw new Error('解密結果為空，可能是密鑰錯誤');
    }
    return result;
  } catch (error) {
    throw new EncoderError(
      `DES 解密失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}

/**
 * Triple DES (3DES) 加密
 * @param input 明文
 * @param key 密鑰
 * @returns 加密後的 Base64 字串
 */
export function encryptTripleDES(input: string, key: string): string {
  if (!input) {
    throw new EncoderError('輸入不能為空', EncoderErrorType.INVALID_INPUT);
  }
  if (!key) {
    throw new EncoderError('密鑰不能為空', EncoderErrorType.INVALID_INPUT);
  }

  try {
    const keyHash = CryptoJS.MD5(key).toString().substring(0, 24);
    const encrypted = CryptoJS.TripleDES.encrypt(input, CryptoJS.enc.Utf8.parse(keyHash), {
      mode: CryptoJS.mode.ECB,
      padding: CryptoJS.pad.Pkcs7
    });
    return encrypted.toString();
  } catch (error) {
    throw new EncoderError(
      `3DES 加密失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}

/**
 * Triple DES (3DES) 解密
 * @param input 密文 (Base64)
 * @param key 密鑰
 * @returns 解密後的明文
 */
export function decryptTripleDES(input: string, key: string): string {
  if (!input) {
    throw new EncoderError('輸入不能為空', EncoderErrorType.INVALID_INPUT);
  }
  if (!key) {
    throw new EncoderError('密鑰不能為空', EncoderErrorType.INVALID_INPUT);
  }

  try {
    const keyHash = CryptoJS.MD5(key).toString().substring(0, 24);
    const decrypted = CryptoJS.TripleDES.decrypt(input, CryptoJS.enc.Utf8.parse(keyHash), {
      mode: CryptoJS.mode.ECB,
      padding: CryptoJS.pad.Pkcs7
    });
    const result = decrypted.toString(CryptoJS.enc.Utf8);
    if (!result) {
      throw new Error('解密結果為空，可能是密鑰錯誤');
    }
    return result;
  } catch (error) {
    throw new EncoderError(
      `3DES 解密失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}

/**
 * RC4 加密/解密（對稱）
 * @param input 輸入文字
 * @param key 密鑰
 * @returns 處理後的十六進位字串
 */
export function encryptRC4(input: string, key: string): string {
  if (!input) {
    throw new EncoderError('輸入不能為空', EncoderErrorType.INVALID_INPUT);
  }
  if (!key) {
    throw new EncoderError('密鑰不能為空', EncoderErrorType.INVALID_INPUT);
  }

  try {
    const encrypted = CryptoJS.RC4.encrypt(input, key);
    return encrypted.toString();
  } catch (error) {
    throw new EncoderError(
      `RC4 加密失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}

/**
 * RC4 解密
 * @param input 密文 (Base64)
 * @param key 密鑰
 * @returns 解密後的明文
 */
export function decryptRC4(input: string, key: string): string {
  if (!input) {
    throw new EncoderError('輸入不能為空', EncoderErrorType.INVALID_INPUT);
  }
  if (!key) {
    throw new EncoderError('密鑰不能為空', EncoderErrorType.INVALID_INPUT);
  }

  try {
    const decrypted = CryptoJS.RC4.decrypt(input, key);
    const result = decrypted.toString(CryptoJS.enc.Utf8);
    if (!result) {
      throw new Error('解密結果為空，可能是密鑰錯誤');
    }
    return result;
  } catch (error) {
    throw new EncoderError(
      `RC4 解密失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}

/**
 * Rabbit 加密
 * @param input 明文
 * @param key 密鑰
 * @returns 加密後的 Base64 字串
 */
export function encryptRabbit(input: string, key: string): string {
  if (!input) {
    throw new EncoderError('輸入不能為空', EncoderErrorType.INVALID_INPUT);
  }
  if (!key) {
    throw new EncoderError('密鑰不能為空', EncoderErrorType.INVALID_INPUT);
  }

  try {
    const encrypted = CryptoJS.Rabbit.encrypt(input, key);
    return encrypted.toString();
  } catch (error) {
    throw new EncoderError(
      `Rabbit 加密失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}

/**
 * Rabbit 解密
 * @param input 密文 (Base64)
 * @param key 密鑰
 * @returns 解密後的明文
 */
export function decryptRabbit(input: string, key: string): string {
  if (!input) {
    throw new EncoderError('輸入不能為空', EncoderErrorType.INVALID_INPUT);
  }
  if (!key) {
    throw new EncoderError('密鑰不能為空', EncoderErrorType.INVALID_INPUT);
  }

  try {
    const decrypted = CryptoJS.Rabbit.decrypt(input, key);
    const result = decrypted.toString(CryptoJS.enc.Utf8);
    if (!result) {
      throw new Error('解密結果為空，可能是密鑰錯誤');
    }
    return result;
  } catch (error) {
    throw new EncoderError(
      `Rabbit 解密失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}

/**
 * HMAC 計算
 * @param input 輸入資料
 * @param key 密鑰
 * @param algorithm 演算法 (SHA1, SHA256, SHA512, MD5)
 * @returns HMAC 值（十六進位）
 */
export function calculateHMAC(
  input: string,
  key: string,
  algorithm: 'SHA1' | 'SHA256' | 'SHA512' | 'MD5' = 'SHA256'
): string {
  if (!input) {
    throw new EncoderError('輸入不能為空', EncoderErrorType.INVALID_INPUT);
  }
  if (!key) {
    throw new EncoderError('密鑰不能為空', EncoderErrorType.INVALID_INPUT);
  }

  try {
    let hmac;
    switch (algorithm) {
      case 'SHA1':
        hmac = CryptoJS.HmacSHA1(input, key);
        break;
      case 'SHA256':
        hmac = CryptoJS.HmacSHA256(input, key);
        break;
      case 'SHA512':
        hmac = CryptoJS.HmacSHA512(input, key);
        break;
      case 'MD5':
        hmac = CryptoJS.HmacMD5(input, key);
        break;
      default:
        hmac = CryptoJS.HmacSHA256(input, key);
    }
    return hmac.toString(CryptoJS.enc.Hex);
  } catch (error) {
    throw new EncoderError(
      `HMAC 計算失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}

/**
 * PBKDF2 密鑰派生
 * @param password 密碼
 * @param salt 鹽值
 * @param iterations 迭代次數
 * @param keySize 密鑰大小（字數，1字=32位）
 * @returns 派生密鑰（十六進位）
 */
export function derivePBKDF2(
  password: string,
  salt: string,
  iterations: number = 1000,
  keySize: number = 8
): string {
  if (!password) {
    throw new EncoderError('密碼不能為空', EncoderErrorType.INVALID_INPUT);
  }
  if (!salt) {
    throw new EncoderError('鹽值不能為空', EncoderErrorType.INVALID_INPUT);
  }

  try {
    const derived = CryptoJS.PBKDF2(password, salt, {
      keySize: keySize,
      iterations: iterations
    });
    return derived.toString(CryptoJS.enc.Hex);
  } catch (error) {
    throw new EncoderError(
      `PBKDF2 派生失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}
