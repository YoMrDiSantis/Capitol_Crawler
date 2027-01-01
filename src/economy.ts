import type { Mode } from './game';

// Every INF number in the game. One correct answer always buys at least two shop questions,
// and four Notebook finds buy one.
export const shopPrices = { question: 20, memo: 40, coffee: 20, hearingAid: 30, superPac: 250 } as const;
export const findReward = 5;
export const questionsPerFreeMemo = 5;
export const answerReward: Record<Mode, number> = { multiple: 40, short: 50, matrix: 60, mumbled: 60 };

// The shop's own stock. Exploring never turns these up. Once they are gone, the shop sells
// whatever is still missing, so a full 128-entry Notebook is always possible.
export const shopQuestionIds = [7, 10, 14, 20, 23, 30, 37, 41, 48, 51, 58, 63, 65, 67, 69, 73, 77, 80, 81, 83, 91, 93, 99, 100, 106, 113, 117, 121, 126, 127];

/** Taken off the final score of an Easy Mode win, so regular wins rank a little higher. */
export const easyModePenalty = 300;
