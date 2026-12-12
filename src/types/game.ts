export type GameScreen = 'MENU' | 'LEVEL1' | 'LEVEL2' | 'LEVEL3' | 'ENDING';

export interface CoupleProfile {
  character1Name: string; // Default: 布丁
  character1Emoji: string; // 🐼🎀
  character1Title: string; // 樂觀奶油兔
  character2Name: string; // Default: 豆豆
  character2Emoji: string; // 🐻❤️
  character2Title: string; // 溫柔小狸貓
}

export interface GameStats {
  level1Moves: number;
  level1Time: number; // in seconds
  level2Score: number;
  level2Time: number;
  level3Bubbles: number;
  level3Time: number;
  totalTime: number;
}
