import React, { useEffect, useState } from 'react';
import Svg, { Circle, G, Line, Path, Rect } from 'react-native-svg';
import { c } from '../theme';
import { LCD_BLINK_INTERVAL_MS, LCD_DIM_DOT_OPACITY, LCD_SEGMENT_RECTS, LCD_UNLIT_SEGMENT_OPACITY, SEGMENTS } from './segments';

// assets/beep/answer-counter.svg — LCD panel with a 5-digit 7-segment answer count.
const XS = [59, 111, 163, 215, 267];
export function AnswerCounter({ count, width, active }: { count: number; width: number; active: boolean }) {
  const [litDots, setLitDots] = useState(1);

  useEffect(() => {
    if (!active) return;
    setLitDots(1);
    const timer = setInterval(() => setLitDots(count => count % 3 + 1), LCD_BLINK_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [active]);

  const n = String(Math.min(99999, Math.max(0, count))).padStart(5, '0');
  const firstSig = n.search(/[1-9]/);
  return (
    <Svg width={width} height={(width * 230) / 360} viewBox="0 0 360 230" accessibilityRole="image" accessibilityLabel={`${count} answers so far`}>
      <Path d="M125 28 L180 8 L235 28" fill="none" stroke="#433038" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx={180} cy={8} r={4} fill="#2F2027" />
      <Rect x={118} y={24} width={14} height={6} rx={2} fill="#2F2027" />
      <Rect x={228} y={24} width={14} height={6} rx={2} fill="#2F2027" />
      <Rect x={22} y={28} width={316} height={162} rx={14} fill="#2F2027" />
      <Rect x={28} y={34} width={304} height={150} rx={10} fill="#433038" />
      <Line x1={28} y1={34} x2={38} y2={44} stroke="#2F2027" strokeWidth={2} />
      <Line x1={332} y1={34} x2={322} y2={44} stroke="#2F2027" strokeWidth={2} />
      <Line x1={28} y1={184} x2={38} y2={174} stroke="#2F2027" strokeWidth={2} />
      <Line x1={332} y1={184} x2={322} y2={174} stroke="#2F2027" strokeWidth={2} />
      <Rect x={38} y={44} width={284} height={130} rx={6} fill={c.lcd} />
      <Rect x={39.5} y={45.5} width={281} height={127} rx={5} fill="none" stroke="#B8C2B0" strokeWidth={2.5} />
      {[56, 67, 78].map((x, index) => (
        <Circle key={x} cx={x} cy={59} r={3} fill={c.ink} opacity={index < litDots ? 1 : LCD_DIM_DOT_OPACITY} />
      ))}
      <Line x1={50} y1={70} x2={310} y2={70} stroke="#2F2027" strokeWidth={1.2} opacity={0.25} />
      <G fill={c.ink}>
        {XS.flatMap((x0, index) => {
          const litSegments = SEGMENTS[n[index]];
          const litOpacity = firstSig < 0 || index < firstSig ? 0.28 : 1;
          return Object.entries(LCD_SEGMENT_RECTS).map(([key, [x, y, width, height]]) => (
            <Rect key={`${index}${key}`} x={x0 + x} y={86 + y} width={width} height={height} rx={2.5}
              opacity={litSegments.includes(key) ? litOpacity : LCD_UNLIT_SEGMENT_OPACITY} />
          ));
        })}
      </G>
      <Rect x={14} y={186} width={332} height={12} rx={5} fill="#2F2027" />
      <Rect x={18} y={188} width={324} height={5} rx={2.5} fill="#433038" />
      <Rect x={54} y={176} width={34} height={10} rx={2.5} fill="#2F2027" />
      <Rect x={56} y={177} width={30} height={4} rx={1.5} fill="#B8C2B0" />
      <Rect x={268} y={181} width={22} height={5} rx={2} fill="#DCE3D5" stroke="#2F2027" strokeWidth={1.2} />
      <Rect x={295} y={181} width={16} height={5} rx={2} fill="#DCE3D5" stroke="#2F2027" strokeWidth={1.2} />
    </Svg>
  );
}
