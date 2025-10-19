/**
 * CTF Flag 配置文件
 * 用於管理 CTF 挑戰中的 flag 和觸發條件
 *
 * 注意：在生產環境中，這些值應該從環境變數或安全的配置系統中讀取
 */

export interface FlagConfig {
  /** 觸發序列（編碼後的內容） */
  trigger: string;
  /** 解碼後的文字 */
  decoded: string;
  /** 對應的 flag */
  flag: string;
  /** flag 描述 */
  description?: string;
}

/**
 * Morse Code Flag 配置
 * 可以通過環境變數 VITE_MORSE_FLAGS 覆蓋
 */
export const MORSE_FLAGS: FlagConfig[] = [
  {
    trigger: '... --- ... -.-. - ..-.',
    decoded: 'SOS CTF',
    flag: process.env.VITE_FLAG_1 || 'CTF{M0rs3_S0S_D1sc0v3r3d}',
    description: 'SOS CTF 觸發序列'
  },
  {
    trigger: '.... .. -.. -.. . -. ..-. .-.. .- --.',
    decoded: 'HIDDEN FLAG',
    flag: process.env.VITE_FLAG_2 || 'CTF{H1dd3n_M0rs3_Fl4g}',
    description: '隱藏 Flag 觸發序列'
  },
  {
    trigger: '... . -.-. .-. . -',
    decoded: 'SECRET',
    flag: process.env.VITE_FLAG_3 || 'CTF{S3cr3t_M3ss4g3}',
    description: 'Secret 觸發序列'
  },
  {
    trigger: '..-. .-.. .- --. ..-. --- ..- -. -..',
    decoded: 'FLAG FOUND',
    flag: process.env.VITE_FLAG_4 || 'CTF{Fl4g_F0und_C0ngr4ts}',
    description: 'Flag Found 觸發序列'
  }
];

/**
 * Header Easter Egg 配置
 */
export const HEADER_FLAG = process.env.VITE_HEADER_FLAG || 'CTF{E4st3r_3gg_F0und}';

/**
 * 啟用/停用 Flag 功能
 * 在非 CTF 環境中可以設為 false
 */
export const ENABLE_FLAGS = process.env.VITE_ENABLE_FLAGS !== 'false';

/**
 * Flag 顯示格式
 */
export interface FlagDisplay {
  showCongratulations: boolean;
  customMessage?: string;
}

export const FLAG_DISPLAY_CONFIG: FlagDisplay = {
  showCongratulations: true,
  customMessage: process.env.VITE_FLAG_MESSAGE || '恭喜你發現了隱藏的 flag！'
};

/**
 * 取得 Morse Flag 配置
 * 支援從環境變數動態載入
 */
export function getMorseFlags(): FlagConfig[] {
  // 如果停用 flags，返回空陣列
  if (!ENABLE_FLAGS) {
    return [];
  }

  // 嘗試從環境變數載入自訂 flags
  const customFlags = process.env.VITE_MORSE_FLAGS;
  if (customFlags) {
    try {
      return JSON.parse(customFlags) as FlagConfig[];
    } catch (e) {
      console.warn('Failed to parse custom morse flags, using defaults');
    }
  }

  return MORSE_FLAGS;
}

/**
 * 格式化 flag 顯示訊息
 */
export function formatFlagMessage(decoded: string, flag: string): string {
  if (!FLAG_DISPLAY_CONFIG.showCongratulations) {
    return flag;
  }

  return `${decoded}\n\n${FLAG_DISPLAY_CONFIG.customMessage}\n${flag}`;
}
