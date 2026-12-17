import { Easing, Platform } from 'react-native';

// Beep design tokens, taken 1:1 from the Claude Design prototype (App.dc.html).
export const c = {
  ink: '#2F2027', // signature
  inkSoft: '#433038',
  inkLine: '#4A353E',
  bg: '#F6F4F5',
  card: '#FFFFFF',
  text: '#1E1A1C',
  sub: '#6E6468',
  muted: '#8C8186',
  faint: '#A39A9E',
  future: '#B8AEB3',
  hair: '#EDE9EB',
  border: '#E6DFE2',
  grabber: '#D8CFD3',
  lcd: '#DCE3D5',
  lcdLine: '#B8C2B0',
  white: '#FFFFFF',
  danger: '#C2413B', // destructive actions
} as const;

export const font = Platform.select({ ios: 'System', default: undefined });
export const mono = Platform.select({ ios: 'Menlo', default: 'monospace' });

// .pw-ease: transform .42s cubic-bezier(.2,.8,.2,1), opacity .3s ease
export const easeOut = Easing.bezier(0.2, 0.8, 0.2, 1);
export const ease = Easing.bezier(0.25, 0.1, 0.25, 1);
export const T_MOVE = 420;
export const T_FADE = 300;

// .pw-card: 0 1px 2px rgba(20,20,30,.04), 0 8px 24px rgba(20,20,30,.06)
export const cardShadow = Platform.select({
  ios: { shadowColor: '#14141E', shadowOpacity: 0.07, shadowRadius: 12, shadowOffset: { width: 0, height: 6 } },
  default: { elevation: 2 },
});

export const shadow = (color: string, opacity: number, radius: number, y: number, elevation = 4) => Platform.select({
  ios: { shadowColor: color, shadowOpacity: opacity, shadowRadius: radius / 2, shadowOffset: { width: 0, height: y } },
  default: { elevation },
});

export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const WEEKDAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
export const WEEKDAYS_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
