import React from 'react';
import Svg, { G, Rect } from 'react-native-svg';
import { c } from '../theme';
import { BEEP_SEGMENT_RADIUS, BEEP_SEGMENT_RECTS, LCD_UNLIT_SEGMENT_OPACITY } from './segments';

const LETTERS = ['abcdefg', 'adefg', 'adefg', 'abefg'];

export function BeepLogo({ width = 112, height = width * 118 / 258, color = c.ink }: {
  width?: number;
  height?: number;
  color?: string;
}) {
  return (
    <Svg width={width} height={height} viewBox="0 0 258 118" accessibilityRole="image" accessibilityLabel="BEEP">
      {LETTERS.map((lit, index) => (
        <G key={index} x={14 + index * 62} y={14} fill={color}>
          {Object.entries(BEEP_SEGMENT_RECTS).map(([segment, [x, y, width, height]]) => (
            <Rect key={segment} x={x} y={y} width={width} height={height} rx={BEEP_SEGMENT_RADIUS}
              opacity={lit.includes(segment) ? 1 : LCD_UNLIT_SEGMENT_OPACITY} />
          ))}
        </G>
      ))}
    </Svg>
  );
}
