import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, Easing, Image, PanResponder, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { BeepLogo } from '../svg/BeepLogo';
import { Watch } from '../svg/Watch';
import { CheckBadge, ChevronUp } from '../svg/Icons';
import { Press } from '../ui';
import { c, shadow } from '../theme';
import type { Journal } from '../useJournal';

const wristImage = require('../../assets/beep/watch-wrist.png');
const WRIST_FIST_TIP_X = 0.97;

export function TodayScreen({ journal, top, openQA, onHeaderLayout }: {
  journal: Journal;
  top: number;
  openQA: () => void;
  onHeaderLayout: (bottom: number) => void;
}) {
  const { today, todayKey, dayNumber } = journal;
  const { width } = useWindowDimensions();
  const stageWidth = width;
  const WRIST_SOURCE_ANCHOR_X = 1074 / 2148;
  const WRIST_SOURCE_ANCHOR_Y = 366 / 732;
  const wristWidth = stageWidth * 2.15 * 1.77;
  const wristHeight = wristWidth * 732 / 2148;
  const watchSize = stageWidth * 2.15 * 0.25 * 1.3;
  const bleed = wristHeight * 0.2;
  const wristLeft = stageWidth / 2 - wristWidth * WRIST_SOURCE_ANCHOR_X;
  // Knuckles sit at ~97% of the image width; start with them just past the left wall.
  const slideDistance = wristLeft + wristWidth * WRIST_FIST_TIP_X;
  const slide = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(slide, {
      toValue: 1,
      duration: 900,
      delay: 150,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [slide]);
  // Horizontal drag on the wrist: follows the finger left, rubber-bands to the right.
  const drag = useRef(new Animated.Value(0)).current;
  const dragStart = useRef(0);
  const maxPull = useRef(slideDistance);
  maxPull.current = slideDistance;
  const pan = useMemo(() => PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 6 && Math.abs(g.dx) > Math.abs(g.dy),
    onPanResponderGrant: () => drag.stopAnimation(v => { dragStart.current = v; }),
    onPanResponderMove: (_, g) => {
      const x = dragStart.current + g.dx;
      drag.setValue(x > 0 ? x * 0.2 : Math.max(x, -maxPull.current));
    },
    onPanResponderRelease: (_, g) => settle(g.vx),
    onPanResponderTerminate: (_, g) => settle(g.vx),
  }), [drag]);
  // Called when the finger lifts. vx = release velocity (px/ms, negative = flicking left).
  // drag currently holds the offset (0 = resting, -maxPull.current = fist fully behind the left wall).
  function settle(vx: number) {
    Animated.spring(drag, {
      toValue: 0,
      velocity: vx * 1000, // gesture vx is px/ms; spring velocity is px/s
      tension: 60,
      friction: 7,
      useNativeDriver: true,
    }).start();
  }
  const answered = journal.answers.has(todayKey);
  const day = dayNumber.toLocaleString('en-US');
  return (
    <View style={[s.root, { paddingTop: top }]}>
      <View
        style={s.header}
        onLayout={({ nativeEvent: { layout } }) => onHeaderLayout(layout.y + layout.height)}
      >
        <BeepLogo />
        <Text accessibilityLabel={`Journaling day ${day}`} style={s.day}>Day {day}</Text>
      </View>
      <View style={s.center}>
        <View {...pan.panHandlers} style={{ width: stageWidth, height: wristHeight }}>
          {/* Clips only horizontally (the "wall"); bleeds vertically so the fist isn't cut */}
          <View style={[s.watchClip, { top: -bleed, width: stageWidth, height: wristHeight + bleed * 2 }]}>
          {/* Wrist + watch move as one unit */}
          <Animated.View style={[StyleSheet.absoluteFill, {
            transform: [{ translateX: Animated.add(
              slide.interpolate({ inputRange: [0, 1], outputRange: [-slideDistance, 0] }),
              drag,
            ) }],
          }]}>
            <Image source={wristImage} accessible={false} style={[s.wrist, {
              width: wristWidth,
              height: wristHeight,
              left: wristLeft,
              top: bleed - wristHeight * 0.12 + 3,
            }]} />
            <View style={{
              position: 'absolute',
              left: (stageWidth - watchSize) / 2,
              top: bleed + wristHeight * WRIST_SOURCE_ANCHOR_Y - watchSize / 2,
            }}>
              <Watch y={today.y} m={today.m} d={today.d} size={watchSize} />
            </View>
          </Animated.View>
          </View>
        </View>
        {answered ? (
          <View style={s.savedWrap}>
            <View style={s.savedRow}><CheckBadge /><Text style={s.savedText}>Today's answer is saved</Text></View>
            <Press onPress={openQA} style={s.viewBtn}><Text style={s.viewText}>View my answer</Text></Press>
          </View>
        ) : (
          <Press onPress={openQA} style={s.seeBtn}>
            <Text style={s.seeText}>See today's question</Text>
            <ChevronUp />
          </Press>
        )}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, paddingHorizontal: 16 },
  header: { paddingTop: 6, paddingHorizontal: 4, alignItems: 'center', gap: 4 },
  day: { fontSize: 15, lineHeight: 20, fontWeight: '500', color: c.sub, fontVariant: ['tabular-nums'] },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 18 },
  watchClip: { position: 'absolute', left: 0, overflow: 'hidden' },
  wrist: { position: 'absolute', top: 0 },
  seeBtn: { height: 54, paddingHorizontal: 28, borderRadius: 27, backgroundColor: c.ink, flexDirection: 'row', alignItems: 'center', gap: 10, transform: [{ translateY: -80 }], ...shadow(c.ink, 0.25, 24, 10, 6) },
  seeText: { color: c.white, fontSize: 16, fontWeight: '600' },
  savedWrap: { alignItems: 'center', gap: 10, transform: [{ translateY: -80 }] },
  savedRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  savedText: { fontSize: 13, color: c.sub },
  viewBtn: { height: 50, paddingHorizontal: 26, borderRadius: 25, borderWidth: 1, borderColor: c.border, backgroundColor: c.white, alignItems: 'center', justifyContent: 'center' },
  viewText: { fontSize: 16, fontWeight: '600', color: c.text },
});
