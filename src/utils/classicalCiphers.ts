/**
 * 古典密碼演算法
 * 包含 Columnar Transposition, Four-square, Beaufort, Hill, Autokey 等
 */

import { EncoderError, EncoderErrorType } from './errors';

/**
 * 列移位密碼（Columnar Transposition）加密
 * @param input 明文
 * @param key 密鑰（決定列的排列順序）
 * @returns 密文
 */
export function encryptColumnar(input: string, key: string): string {
  if (!input) {
    throw new EncoderError('輸入不能為空', EncoderErrorType.INVALID_INPUT);
  }
  if (!key) {
    throw new EncoderError('密鑰不能為空', EncoderErrorType.INVALID_INPUT);
  }

  try {
    // 移除非字母字符並轉大寫
    const cleanInput = input.replace(/[^A-Za-z]/g, '').toUpperCase();
    const cleanKey = key.toUpperCase();
    const keyLength = cleanKey.length;

    // 計算密鑰字母的順序
    const keyOrder = Array.from(cleanKey)
      .map((char, idx) => ({ char, idx }))
      .sort((a, b) => a.char.localeCompare(b.char))
      .map((item, order) => ({ ...item, order }))
      .sort((a, b) => a.idx - b.idx)
      .map(item => item.order);

    // 建立矩陣
    const rows = Math.ceil(cleanInput.length / keyLength);
    const matrix: string[][] = Array(rows).fill(null).map(() => Array(keyLength).fill('X'));

    // 填充矩陣
    for (let i = 0; i < cleanInput.length; i++) {
      const row = Math.floor(i / keyLength);
      const col = i % keyLength;
      matrix[row][col] = cleanInput[i];
    }

    // 按照密鑰順序讀取列
    let result = '';
    for (let order = 0; order < keyLength; order++) {
      const col = keyOrder.indexOf(order);
      for (let row = 0; row < rows; row++) {
        result += matrix[row][col];
      }
    }

    return result;
  } catch (error) {
    throw new EncoderError(
      `列移位加密失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}

/**
 * 列移位密碼解密
 * @param input 密文
 * @param key 密鑰
 * @returns 明文
 */
export function decryptColumnar(input: string, key: string): string {
  if (!input) {
    throw new EncoderError('輸入不能為空', EncoderErrorType.INVALID_INPUT);
  }
  if (!key) {
    throw new EncoderError('密鑰不能為空', EncoderErrorType.INVALID_INPUT);
  }

  try {
    const cleanInput = input.replace(/[^A-Za-z]/g, '').toUpperCase();
    const cleanKey = key.toUpperCase();
    const keyLength = cleanKey.length;
    const rows = Math.ceil(cleanInput.length / keyLength);

    // 計算密鑰字母的順序
    const keyOrder = Array.from(cleanKey)
      .map((char, idx) => ({ char, idx }))
      .sort((a, b) => a.char.localeCompare(b.char))
      .map((item, order) => ({ ...item, order }))
      .sort((a, b) => a.idx - b.idx)
      .map(item => item.order);

    // 建立矩陣
    const matrix: string[][] = Array(rows).fill(null).map(() => Array(keyLength).fill(''));

    // 按照密鑰順序填充列
    let inputIdx = 0;
    for (let order = 0; order < keyLength; order++) {
      const col = keyOrder.indexOf(order);
      for (let row = 0; row < rows; row++) {
        if (inputIdx < cleanInput.length) {
          matrix[row][col] = cleanInput[inputIdx++];
        }
      }
    }

    // 按行讀取
    let result = '';
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < keyLength; col++) {
        if (matrix[row][col] && matrix[row][col] !== 'X') {
          result += matrix[row][col];
        }
      }
    }

    return result;
  } catch (error) {
    throw new EncoderError(
      `列移位解密失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}

/**
 * Four-square 密碼加密
 * @param input 明文
 * @param key1 第一個密鑰
 * @param key2 第二個密鑰
 * @returns 密文
 */
export function encryptFourSquare(input: string, key1: string, key2: string): string {
  if (!input) {
    throw new EncoderError('輸入不能為空', EncoderErrorType.INVALID_INPUT);
  }
  if (!key1 || !key2) {
    throw new EncoderError('密鑰不能為空', EncoderErrorType.INVALID_INPUT);
  }

  try {
    // 創建 Polybius 方格（將 J 替換為 I）
    const createSquare = (key: string): string[][] => {
      const alphabet = 'ABCDEFGHIKLMNOPQRSTUVWXYZ'; // 無 J
      const cleanKey = key.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
      const unique = [...new Set(cleanKey + alphabet)];
      const square: string[][] = [];

      for (let i = 0; i < 5; i++) {
        square.push(unique.slice(i * 5, (i + 1) * 5));
      }

      return square;
    };

    const square1 = createSquare('ABCDEFGHIKLMNOPQRSTUVWXYZ'); // 標準方格
    const square2 = createSquare(key1);
    const square3 = createSquare(key2);
    const square4 = createSquare('ABCDEFGHIKLMNOPQRSTUVWXYZ'); // 標準方格

    // 清理輸入
    let cleanInput = input.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');

    // 如果長度為奇數，添加 X
    if (cleanInput.length % 2 !== 0) {
      cleanInput += 'X';
    }

    // 查找字母在方格中的位置
    const findPosition = (square: string[][], char: string): [number, number] => {
      for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 5; j++) {
          if (square[i][j] === char) {
            return [i, j];
          }
        }
      }
      return [0, 0];
    };

    let result = '';
    for (let i = 0; i < cleanInput.length; i += 2) {
      const char1 = cleanInput[i];
      const char2 = cleanInput[i + 1];

      const [row1, col1] = findPosition(square1, char1);
      const [row2, col2] = findPosition(square4, char2);

      result += square2[row1][col2];
      result += square3[row2][col1];
    }

    return result;
  } catch (error) {
    throw new EncoderError(
      `Four-square 加密失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}

/**
 * Four-square 密碼解密
 * @param input 密文
 * @param key1 第一個密鑰
 * @param key2 第二個密鑰
 * @returns 明文
 */
export function decryptFourSquare(input: string, key1: string, key2: string): string {
  if (!input) {
    throw new EncoderError('輸入不能為空', EncoderErrorType.INVALID_INPUT);
  }
  if (!key1 || !key2) {
    throw new EncoderError('密鑰不能為空', EncoderErrorType.INVALID_INPUT);
  }

  try {
    const createSquare = (key: string): string[][] => {
      const alphabet = 'ABCDEFGHIKLMNOPQRSTUVWXYZ';
      const cleanKey = key.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
      const unique = [...new Set(cleanKey + alphabet)];
      const square: string[][] = [];

      for (let i = 0; i < 5; i++) {
        square.push(unique.slice(i * 5, (i + 1) * 5));
      }

      return square;
    };

    const square1 = createSquare('ABCDEFGHIKLMNOPQRSTUVWXYZ');
    const square2 = createSquare(key1);
    const square3 = createSquare(key2);
    const square4 = createSquare('ABCDEFGHIKLMNOPQRSTUVWXYZ');

    const cleanInput = input.toUpperCase().replace(/[^A-Z]/g, '');

    const findPosition = (square: string[][], char: string): [number, number] => {
      for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 5; j++) {
          if (square[i][j] === char) {
            return [i, j];
          }
        }
      }
      return [0, 0];
    };

    let result = '';
    for (let i = 0; i < cleanInput.length; i += 2) {
      const char1 = cleanInput[i];
      const char2 = cleanInput[i + 1];

      const [row1, col1] = findPosition(square2, char1);
      const [row2, col2] = findPosition(square3, char2);

      result += square1[row1][col2];
      result += square4[row2][col1];
    }

    return result;
  } catch (error) {
    throw new EncoderError(
      `Four-square 解密失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}

/**
 * Beaufort 密碼加密/解密（對稱）
 * @param input 輸入文字
 * @param key 密鑰
 * @returns 輸出文字
 */
export function encryptBeaufort(input: string, key: string): string {
  if (!input) {
    throw new EncoderError('輸入不能為空', EncoderErrorType.INVALID_INPUT);
  }
  if (!key) {
    throw new EncoderError('密鑰不能為空', EncoderErrorType.INVALID_INPUT);
  }

  try {
    const cleanInput = input.toUpperCase().replace(/[^A-Z]/g, '');
    const cleanKey = key.toUpperCase().replace(/[^A-Z]/g, '');

    if (cleanKey.length === 0) {
      throw new Error('密鑰必須包含至少一個字母');
    }

    let result = '';
    for (let i = 0; i < cleanInput.length; i++) {
      const inputChar = cleanInput[i];
      const keyChar = cleanKey[i % cleanKey.length];

      const inputCode = inputChar.charCodeAt(0) - 65;
      const keyCode = keyChar.charCodeAt(0) - 65;

      // Beaufort: C = K - P (mod 26)
      const resultCode = (keyCode - inputCode + 26) % 26;
      result += String.fromCharCode(resultCode + 65);
    }

    return result;
  } catch (error) {
    throw new EncoderError(
      `Beaufort 密碼失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}

/**
 * Autokey 密碼加密
 * @param input 明文
 * @param key 初始密鑰
 * @returns 密文
 */
export function encryptAutokey(input: string, key: string): string {
  if (!input) {
    throw new EncoderError('輸入不能為空', EncoderErrorType.INVALID_INPUT);
  }
  if (!key) {
    throw new EncoderError('密鑰不能為空', EncoderErrorType.INVALID_INPUT);
  }

  try {
    const cleanInput = input.toUpperCase().replace(/[^A-Z]/g, '');
    const cleanKey = key.toUpperCase().replace(/[^A-Z]/g, '');

    // 構建完整密鑰：初始密鑰 + 明文
    const fullKey = cleanKey + cleanInput;

    let result = '';
    for (let i = 0; i < cleanInput.length; i++) {
      const inputCode = cleanInput.charCodeAt(i) - 65;
      const keyCode = fullKey.charCodeAt(i) - 65;
      const resultCode = (inputCode + keyCode) % 26;
      result += String.fromCharCode(resultCode + 65);
    }

    return result;
  } catch (error) {
    throw new EncoderError(
      `Autokey 加密失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}

/**
 * Autokey 密碼解密
 * @param input 密文
 * @param key 初始密鑰
 * @returns 明文
 */
export function decryptAutokey(input: string, key: string): string {
  if (!input) {
    throw new EncoderError('輸入不能為空', EncoderErrorType.INVALID_INPUT);
  }
  if (!key) {
    throw new EncoderError('密鑰不能為空', EncoderErrorType.INVALID_INPUT);
  }

  try {
    const cleanInput = input.toUpperCase().replace(/[^A-Z]/g, '');
    const cleanKey = key.toUpperCase().replace(/[^A-Z]/g, '');

    let result = '';
    let fullKey = cleanKey;

    for (let i = 0; i < cleanInput.length; i++) {
      const inputCode = cleanInput.charCodeAt(i) - 65;
      const keyCode = fullKey.charCodeAt(i) - 65;
      const resultCode = (inputCode - keyCode + 26) % 26;
      const plainChar = String.fromCharCode(resultCode + 65);
      result += plainChar;
      fullKey += plainChar; // 將解密的字符添加到密鑰
    }

    return result;
  } catch (error) {
    throw new EncoderError(
      `Autokey 解密失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}

/**
 * Polybius Square 密碼加密
 * @param input 明文
 * @returns 密文（數字對）
 */
export function encryptPolybius(input: string): string {
  if (!input) {
    throw new EncoderError('輸入不能為空', EncoderErrorType.INVALID_INPUT);
  }

  try {
    const square = [
      ['A', 'B', 'C', 'D', 'E'],
      ['F', 'G', 'H', 'I/J', 'K'],
      ['L', 'M', 'N', 'O', 'P'],
      ['Q', 'R', 'S', 'T', 'U'],
      ['V', 'W', 'X', 'Y', 'Z']
    ];

    const cleanInput = input.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');

    let result = '';
    for (const char of cleanInput) {
      let found = false;
      for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 5; j++) {
          if (square[i][j].includes(char)) {
            result += `${i + 1}${j + 1} `;
            found = true;
            break;
          }
        }
        if (found) break;
      }
    }

    return result.trim();
  } catch (error) {
    throw new EncoderError(
      `Polybius 加密失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}

/**
 * Polybius Square 密碼解密
 * @param input 密文（數字對）
 * @returns 明文
 */
export function decryptPolybius(input: string): string {
  if (!input) {
    throw new EncoderError('輸入不能為空', EncoderErrorType.INVALID_INPUT);
  }

  try {
    const square = [
      ['A', 'B', 'C', 'D', 'E'],
      ['F', 'G', 'H', 'I/J', 'K'],
      ['L', 'M', 'N', 'O', 'P'],
      ['Q', 'R', 'S', 'T', 'U'],
      ['V', 'W', 'X', 'Y', 'Z']
    ];

    // 提取所有數字對
    const pairs = input.match(/\d{2}/g);
    if (!pairs) {
      throw new Error('無效的 Polybius 密文格式');
    }

    let result = '';
    for (const pair of pairs) {
      const row = parseInt(pair[0]) - 1;
      const col = parseInt(pair[1]) - 1;

      if (row >= 0 && row < 5 && col >= 0 && col < 5) {
        result += square[row][col].replace('/J', '');
      }
    }

    return result;
  } catch (error) {
    throw new EncoderError(
      `Polybius 解密失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}

/**
 * Bifid 密碼加密
 * @param input 明文
 * @param key 密鑰
 * @returns 密文
 */
export function encryptBifid(input: string, key: string = ''): string {
  if (!input) {
    throw new EncoderError('輸入不能為空', EncoderErrorType.INVALID_INPUT);
  }

  try {
    // 建立 Polybius 方格
    const alphabet = 'ABCDEFGHIKLMNOPQRSTUVWXYZ';
    const cleanKey = key.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
    const unique = [...new Set(cleanKey + alphabet)].slice(0, 25);

    const square: string[][] = [];
    for (let i = 0; i < 5; i++) {
      square.push(unique.slice(i * 5, (i + 1) * 5));
    }

    const cleanInput = input.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');

    // 轉換為座標
    const coords: number[] = [];
    for (const char of cleanInput) {
      for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 5; j++) {
          if (square[i][j] === char) {
            coords.push(i, j);
          }
        }
      }
    }

    // 重新配對座標
    let result = '';
    for (let i = 0; i < coords.length; i += 2) {
      if (i + 1 < coords.length) {
        const row = coords[i];
        const col = coords[i + 1];
        result += square[row][col];
      }
    }

    return result;
  } catch (error) {
    throw new EncoderError(
      `Bifid 加密失敗: ${error instanceof Error ? error.message : '未知錯誤'}`,
      EncoderErrorType.INVALID_INPUT
    );
  }
}
