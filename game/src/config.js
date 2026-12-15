// Shared layout and tuning constants. The whole game is drawn in a fixed
// 1280x720 logical space and scaled to fit the window, so scene coordinates,
// click hit-tests and screenshots all agree with each other.
export const W = 1280;
export const H = 720;
export const PANEL = { y: 104, w: 580, h: 512, leftX: 36, rightX: 664 };
export const MISS_TIME_PENALTY = 5;   // seconds taken off the clock per wrong click
export const HINT_COST = 150;         // score points per hint
export const FOUND_POINTS = 200;
export const COMBO_STEP = 50;
export const TIME_BONUS_PER_SECOND = 10;
