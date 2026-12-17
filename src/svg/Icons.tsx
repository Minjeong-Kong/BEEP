import React from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { c } from '../theme';

// Icons from the prototype (also saved as files in assets/beep/icons/).
type P = { size?: number; color?: string };
type TabIconProps = P & { filled?: boolean };

export const HomeIcon = ({ size = 26, color = c.white, filled = false }: TabIconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path
      d="M3.5 11.2a2 2 0 0 1 .7-1.52l6.5-5.56a2 2 0 0 1 2.6 0l6.5 5.56a2 2 0 0 1 .7 1.52V18a2.5 2.5 0 0 1-2.5 2.5h-2.5a1 1 0 0 1-1-1v-3.75c0-.7-.55-1.25-1.25-1.25h-2.5c-.7 0-1.25.55-1.25 1.25v3.75a1 1 0 0 1-1 1H6A2.5 2.5 0 0 1 3.5 18Z"
      fill={filled ? color : 'none'}
      stroke={color}
      strokeWidth={1.9}
      strokeLinejoin="round"
    />
  </Svg>
);
export const DiaryIcon = ({ size = 26, color = c.white, filled = false }: TabIconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x={5} y={3} width={14} height={18} rx={2.5} fill={filled ? color : 'none'} stroke={color} strokeWidth={1.9} />
    <Path d="M9 8h6M9 12h6" stroke={filled ? c.ink : color} strokeWidth={1.9} />
  </Svg>
);
export const MeIcon = ({ size = 26, color = c.white, filled = false }: TabIconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx={12} cy={6.75} r={3.5} fill={filled ? color : 'none'} stroke={color} strokeWidth={1.9} />
    <Path d="M4.75 19.25v-.5A5.75 5.75 0 0 1 10.5 13h3a5.75 5.75 0 0 1 5.75 5.75v.5a1.5 1.5 0 0 1-1.5 1.5H6.25a1.5 1.5 0 0 1-1.5-1.5Z" fill={filled ? color : 'none'} stroke={color} strokeWidth={1.9} strokeLinejoin="round" />
  </Svg>
);
export const ChevronUp = ({ size = 16, color = c.white }: P) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none"><Path d="M6 15l6-6 6 6" stroke={color} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" /></Svg>
);
export const BellIcon = ({ size = 26, color = c.white }: P) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15Z" stroke={color} strokeWidth={1.9} strokeLinejoin="round" />
    <Path d="M10 20.5a2 2 0 0 0 4 0" stroke={color} strokeWidth={1.9} strokeLinecap="round" />
  </Svg>
);
export const ChevronDown = ({ size = 18, color = c.ink }: P) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none"><Path d="m6 9 6 6 6-6" stroke={color} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" /></Svg>
);
export const ChevronLeft = ({ size = 18, color = c.ink }: P) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none"><Path d="m15 5-7 7 7 7" stroke={color} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" /></Svg>
);
export const ChevronRight = ({ size = 18, color = c.ink }: P) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none"><Path d="m9 5 7 7-7 7" stroke={color} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" /></Svg>
);
export const CheckBadge = ({ size = 16 }: P) => (
  <Svg width={size} height={size} viewBox="0 0 24 24"><Circle cx={12} cy={12} r={11} fill={c.ink} /><Path d="m7 12.5 3.2 3.2L17 9" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" /></Svg>
);
export const CloseIcon = ({ size = 14, color = c.sub }: P) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none"><Path d="M6 6l12 12M18 6 6 18" stroke={color} strokeWidth={3} strokeLinecap="round" /></Svg>
);
export const LockIcon = ({ size = 12, color = c.muted }: P) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none"><Rect x={5} y={11} width={14} height={9} rx={2} stroke={color} strokeWidth={2.2} strokeLinecap="round" /><Path d="M8 11V8a4 4 0 0 1 8 0v3" stroke={color} strokeWidth={2.2} strokeLinecap="round" /></Svg>
);
export const CheckMark = ({ size = 18, color = c.ink }: P) => (
  <Svg width={size} height={size} viewBox="0 0 24 24"><Path d="m5 12 5 5 9-10" fill="none" stroke={color} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></Svg>
);
export const BookmarkIcon = ({ size = 24, color = c.ink, filled }: P & { filled: boolean }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24"><Path d="M6 3.5h12a1 1 0 0 1 1 1v16l-7-4.5-7 4.5v-16a1 1 0 0 1 1-1Z" fill={filled ? color : 'none'} stroke={color} strokeWidth={1.9} strokeLinejoin="round" /></Svg>
);
