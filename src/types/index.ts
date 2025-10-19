export type DecodeMethod =
  // 基礎編碼
  | 'base64'
  | 'base32'
  | 'base58'
  | 'base62'
  | 'base85'
  | 'base91'
  | 'base100'
  | 'base45'
  | 'hex'
  | 'binary'
  | 'ascii'
  | 'decimal'
  | 'unicode'
  | 'url'
  | 'html'
  | 'quoted-printable'
  | 'punycode'
  // 古典密碼
  | 'caesar'
  | 'rot13'
  | 'vigenere'
  | 'atbash'
  | 'railfence'
  | 'playfair'
  | 'affine'
  | 'columnar'
  | 'foursquare'
  | 'beaufort'
  | 'autokey'
  | 'polybius'
  | 'bifid'
  // 現代加密
  | 'aes'
  | 'des'
  | '3des'
  | 'rc4'
  | 'rabbit'
  // 特殊編碼
  | 'morse'
  | 'dna'
  | 'tap'
  | 'phonetic'
  | 'jwt'
  | 'hash'
  | 'hmac'
  // 程式語言編碼
  | 'brainfuck'
  | 'jsfuck'
  | 'aaencode'
  | 'ook'
  // 隱寫術
  | 'whitespace'
  | 'zero-width'
  | 'stegano'
  | 'audio-steg'
  // 傳統編碼
  | 'uuencode'
  | 'xxencode';

export interface DecoderOptions {
  // 通用選項
  key?: string;
  key1?: string;
  key2?: string;

  // Base 編碼選項
  padding?: boolean;

  // Caesar/Vigenere 選項
  shift?: number;

  // AES 選項
  mode?: 'CBC' | 'ECB' | 'CTR' | 'CFB' | 'OFB';

  // HMAC 選項
  algorithm?: 'SHA1' | 'SHA256' | 'SHA512' | 'MD5';

  // HTML Entity 選項
  useHex?: boolean;

  // Brainfuck 選項
  memorySize?: number;

  // Whitespace 選項
  type?: 'space-tab' | 'space' | 'tab';

  // Zero-width 選項
  zwType?: 'zwsp-zwnj' | 'zwsp' | 'zwnj';

  // UUencode/XXencode 選項
  filename?: string;

  // Tap 碼選項
  format?: 'dots' | 'numbers';

  // Phonetic 碼選項
  separator?: string;
  upperCase?: boolean;

  // DNA 編碼選項
  encoding?: '1' | '2' | '3';

  // PBKDF2 選項
  salt?: string;
  iterations?: number;
  keySize?: number;
}

export interface EncoderResult {
  success: boolean;
  result?: string;
  error?: string;
}

// 緩存配置接口
export interface CacheConfig {
  enabled: boolean;
  maxSize: number;
  ttl: number; // 過期時間（毫秒）
}

// 編碼器性能指標接口
export interface EncoderMetrics {
  encodeTime: number;
  decodeTime: number;
  inputSize: number;
  outputSize: number;
  timestamp: number;
} 