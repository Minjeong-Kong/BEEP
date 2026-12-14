// 7-segment digit map shared by the watch and the answer counter.
export const LCD_BLINK_INTERVAL_MS = 1000;
export const LCD_UNLIT_SEGMENT_OPACITY = 0.07;
export const LCD_DIM_DOT_OPACITY = 0.25;

export const SEGMENTS: Record<string, string> = {
  0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg',
};
// Rounded segments in a 36 × 52 digit slot.
export const LCD_SEGMENT_RECTS = {
  a: [4, 0, 26, 6],
  b: [30, 6, 6, 17],
  c: [30, 29, 6, 17],
  d: [4, 46, 26, 6],
  e: [0, 29, 6, 17],
  f: [0, 6, 6, 17],
  g: [4, 23, 26, 6],
};

// Shared proportions for the BEEP wordmark and the watch digits.
export const BEEP_SEGMENT_RADIUS = 4;
export const BEEP_DIGIT_WIDTH = 44;
export const BEEP_DIGIT_HEIGHT = 90;
export const BEEP_SEGMENT_RECTS = {
  a: [6, 0, 32, 10],
  b: [34, 10, 10, 30],
  c: [34, 50, 10, 30],
  d: [6, 80, 32, 10],
  e: [0, 50, 10, 30],
  f: [0, 10, 10, 30],
  g: [6, 40, 32, 10],
};
