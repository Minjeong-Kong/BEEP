import React, { useEffect, useState } from 'react';
import Svg, { Circle, G, Line, Path, Rect, Text } from 'react-native-svg';
import { c, mono, MONTHS, WEEKDAYS, WEEKDAYS_LONG } from '../theme';
import { BEEP_DIGIT_HEIGHT, BEEP_DIGIT_WIDTH, BEEP_SEGMENT_RADIUS, BEEP_SEGMENT_RECTS, LCD_BLINK_INTERVAL_MS, LCD_DIM_DOT_OPACITY, LCD_UNLIT_SEGMENT_OPACITY, SEGMENTS } from './segments';
import { pad2, weekday } from '../dates';

const DIGIT_SCALE = 48 / BEEP_DIGIT_HEIGHT;

// assets/beep/watch.svg — retro digital watch showing the date as MM:DD.
// On mount the day counts up from 01 (one step every 180 ms) and the colon blinks every second.
export function Watch({ y, m, d, size = 250 }: { y: number; m: number; d: number; size?: number }) {
  const [shownDay, setShownDay] = useState(1);
  const [sepOn, setSepOn] = useState(true);

  useEffect(() => {
    let n = 1;
    setShownDay(1);
    const tick = setInterval(() => { n += 1; setShownDay(Math.min(n, d)); if (n >= d) clearInterval(tick); }, 180);
    return () => clearInterval(tick);
  }, [y, m, d]);

  useEffect(() => {
    const blink = setInterval(() => setSepOn(on => !on), LCD_BLINK_INTERVAL_MS);
    return () => clearInterval(blink);
  }, []);

  const digits = pad2(m + 1) + pad2(shownDay);
  const wd = weekday(y, m, d);
  const sepOp = sepOn ? 1 : LCD_DIM_DOT_OPACITY;
  return (
    <Svg width={size} height={size} viewBox="0 0 300 300" accessibilityRole="image" accessibilityLabel={`${WEEKDAYS_LONG[wd]}, ${MONTHS[m]} ${d}, ${y}`}>
      <Path d="M105 20 H195 L202 75 H98 Z" fill={c.ink} />
      <Path d="M98 225 H202 L195 280 H105 Z" fill={c.ink} />
      <Rect x={115} y={38} width={70} height={4} rx={2} fill={c.inkLine} />
      <Rect x={115} y={50} width={70} height={4} rx={2} fill={c.inkLine} />
      <Rect x={115} y={246} width={70} height={4} rx={2} fill={c.inkLine} />
      <Rect x={115} y={258} width={70} height={4} rx={2} fill={c.inkLine} />
      <Rect x={236} y={102} width={8} height={22} rx={3} fill={c.inkLine} />
      <Rect x={236} y={176} width={8} height={22} rx={3} fill={c.inkLine} />
      <Rect x={56} y={102} width={8} height={22} rx={3} fill={c.inkLine} />
      <Rect x={62} y={70} width={176} height={160} rx={28} fill={c.ink} />
      <Rect x={68} y={76} width={164} height={148} rx={23} fill={c.inkSoft} />
      <Rect x={80} y={90} width={140} height={120} rx={14} fill={c.lcd} />
      <Rect x={82} y={92} width={136} height={116} rx={12} fill="none" stroke={c.lcdLine} strokeWidth={3} />
      <Text x={95} y={113} fontFamily={mono} fontSize={12} fontWeight="bold" fill={c.ink}>{String(y)}</Text>
      <Text x={205} y={113} textAnchor="end" fontFamily={mono} fontSize={12} fontWeight="bold" fill={c.ink}>{WEEKDAYS[wd]}</Text>
      <G fill={c.ink}>
        {[108, 134, 170, 196].map((center, index) => (
          <G key={center} x={center - BEEP_DIGIT_WIDTH * DIGIT_SCALE / 2} y={128} scale={DIGIT_SCALE}>
            {Object.entries(BEEP_SEGMENT_RECTS).map(([segment, [x, y, width, height]]) => (
              <Rect key={segment} x={x} y={y} width={width} height={height} rx={BEEP_SEGMENT_RADIUS}
                opacity={SEGMENTS[digits[index]].includes(segment) ? 1 : LCD_UNLIT_SEGMENT_OPACITY} />
            ))}
          </G>
        ))}
        <Circle cx={150} cy={143} r={3} opacity={sepOp} />
        <Circle cx={150} cy={161} r={3} opacity={sepOp} />
      </G>
      <Line x1={94} y1={188} x2={206} y2={188} stroke={c.ink} strokeWidth={1.5} opacity={0.4} />
      <Circle cx={150} cy={197} r={2} fill={c.ink} opacity={0.6} />
    </Svg>
  );
}
