import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { ChevronLeft, ChevronRight, LockIcon } from '../svg/Icons';
import { Press } from '../ui';
import { c, cardShadow, easeOut, ease, MONTHS, MONTHS_SHORT, shadow } from '../theme';
import { daysInMonth, existsInYear, parseKey, toKey } from '../dates';
import type { Journal } from '../useJournal';

const TILE_W = 58;
const GAP = 8;
const STRIP_PAD = 20;

type Row =
  | { kind: 'text'; y: number; body: string; tag: string }
  | { kind: 'empty'; y: number; body: string }
  | { kind: 'locked'; y: number; body: string };

export function DiaryScreen({ journal, top, active }: { journal: Journal; top: number; active: boolean }) {
  const { width } = useWindowDimensions();
  const { today, todayKey, answers } = journal;
  const [month, setMonth] = useState(today.m);
  const [day, setDay] = useState(today.d);
  const strip = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const detX = useRef(new Animated.Value(0)).current;
  const detOp = useRef(new Animated.Value(1)).current;

  // 5-year window: the start year and the four after it, then the next five, and so on.
  const startYear = parseKey(journal.startKey).y;
  const firstYear = startYear + 5 * Math.floor(Math.max(0, today.y - startYear) / 5);
  const years = [0, 1, 2, 3, 4].map(i => firstYear + i);
  const viewYear = today.y;
  const count = Math.max(...years.map(y => daysInMonth(y, month))); // Feb 29 shows when a leap year is in the window

  const centerOn = useCallback((d: number, animated: boolean) => {
    const x = STRIP_PAD + (d - 1) * (TILE_W + GAP) - (width - TILE_W) / 2;
    strip.current?.scrollTo({ x: Math.max(0, x), animated });
  }, [width]);

  useEffect(() => { centerOn(day, true); }, [month, day, centerOn]);
  useEffect(() => { if (active) centerOn(day, false); }, [active]); // eslint-disable-line react-hooks/exhaustive-deps

  const selectDay = (m: number, d: number, dir: number) => {
    setMonth(m); setDay(d);
    detX.setValue(dir * 36); detOp.setValue(0);
    Animated.parallel([
      Animated.timing(detX, { toValue: 0, duration: 360, easing: easeOut, useNativeDriver: true }),
      Animated.timing(detOp, { toValue: 1, duration: 250, easing: ease, useNativeDriver: true }),
    ]).start();
  };

  const isFutureThisYear = (m: number, d: number) => toKey(viewYear, m, d) > todayKey;
  const isToday = (m: number, d: number) => m === today.m && d === today.d;

  const rows: Row[] = useMemo(() => years.map(y => {
    const exists = existsInYear(y, month, day);
    const key = toKey(y, month, day);
    const answer = exists ? answers.get(key) : undefined;
    if (key > todayKey) {
      return y > today.y
        ? { kind: 'locked', y, body: `Opens ${MONTHS_SHORT[month]} ${day}, ${y}` }
        : { kind: 'empty', y, body: 'Coming up' };
    }
    return answer
      ? { kind: 'text', y, body: answer, tag: key === todayKey ? 'Today' : '' }
      : { kind: 'empty', y, body: 'Not written' };
  }), [years.join(), month, day, answers, todayKey, today.y]); // eslint-disable-line react-hooks/exhaustive-deps

  const offsets = useMemo(() => Array.from({ length: count }, (_, i) => Math.max(0, STRIP_PAD + i * (TILE_W + GAP) - (width - TILE_W) / 2)), [count, width]);
  const atFirst = month === 0, atLast = month === 11;

  return (
    <View style={[s.root, { paddingTop: top }]}>
      <View style={s.header}>
        <Text accessibilityRole="header" accessibilityLiveRegion="polite" style={s.h1}>{MONTHS[month]}</Text>
        <View style={s.navs}>
          <Press accessibilityLabel="Previous month" disabled={atFirst} onPress={() => selectDay(month - 1, 1, -1)} style={[s.navBtn, atFirst && { opacity: 0.35 }]}><ChevronLeft /></Press>
          <Press accessibilityLabel="Next month" disabled={atLast} onPress={() => selectDay(month + 1, 1, 1)} style={[s.navBtn, atLast && { opacity: 0.35 }]}><ChevronRight /></Press>
        </View>
      </View>

      <ScrollView
        ref={strip}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToOffsets={offsets}
        decelerationRate="fast"
        accessibilityLabel={`Days of ${MONTHS[month]}`}
        style={s.strip}
        contentContainerStyle={s.stripContent}
      >
        {Array.from({ length: count }, (_, i) => {
          const d = i + 1, sel = d === day, fut = isFutureThisYear(month, d), td = isToday(month, d);
          const written = answers.has(toKey(viewYear, month, d));
          return (
            <Press
              key={d}
              pressScale={false}
              accessibilityRole="button"
              accessibilityState={{ selected: sel }}
              accessibilityLabel={`${MONTHS[month]} ${d}${written ? ', written' : ''}${td ? ', today' : ''}`}
              onPress={() => { if (d !== day) selectDay(month, d, d > day ? 1 : -1); }}
              style={[s.tile, sel ? s.tileSel : s.tileIdle, td && !sel && s.tileToday]}
            >
              <Text style={[s.tileMon, { color: sel ? c.white : fut ? c.future : c.ink }]}>{MONTHS_SHORT[month]}</Text>
              <Text style={[s.tileNum, { color: sel ? c.white : fut ? c.future : c.ink }]}>{d}</Text>
            </Press>
          );
        })}
      </ScrollView>

      <Animated.ScrollView
        style={{ flex: 1, opacity: detOp, transform: [{ translateX: detX }] }}
        contentContainerStyle={s.detail}
        showsVerticalScrollIndicator={false}
      >
        <View style={s.dayHead}>
          <Text style={s.dayTitle}>{MONTHS[month]} {day}</Text>
          <Text style={s.h2}>{journal.question(month, day)}</Text>
        </View>
        {rows.map(r => {
          if (r.kind === 'text') return (
            <View key={r.y} style={[s.card, s.textCard]}>
              <View style={s.rowHead}><Text style={s.year}>{r.y}</Text><Text style={s.tag}>{r.tag}</Text></View>
              <Text style={s.body}>{r.body}</Text>
            </View>
          );
          if (r.kind === 'empty') return (
            <View key={r.y} style={s.empty}>
              <Text style={s.emptyYear}>{r.y}</Text><Text style={s.emptyBody}>{r.body}</Text>
            </View>
          );
          return (
            <View key={r.y} style={s.locked}>
              <Text style={s.lockedYear}>{r.y}</Text>
              <View style={s.lockedRight}><LockIcon /><Text style={s.lockedBody}>{r.body}</Text></View>
            </View>
          );
        })}
      </Animated.ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, overflow: 'hidden' },
  header: { paddingTop: 8, paddingRight: 12, paddingLeft: 20, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  h1: { marginTop: 2, fontSize: 34, lineHeight: 41, fontWeight: '700', letterSpacing: -0.68, color: c.text },
  navs: { marginBottom: 3, flexDirection: 'row', gap: 6 },
  navBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: c.white, alignItems: 'center', justifyContent: 'center', ...shadow(c.ink, 0.08, 2, 1, 1) },
  strip: { flexGrow: 0 },
  // Keep the shadow inside the scroll viewport, which clips vertical overflow.
  stripContent: { paddingTop: 18, paddingBottom: 30, paddingHorizontal: STRIP_PAD, gap: GAP },
  tile: { width: TILE_W, height: 70, borderRadius: 18, alignItems: 'center', justifyContent: 'center', gap: 2 },
  tileIdle: { backgroundColor: c.white, ...shadow(c.ink, 0.06, 2, 1, 1) },
  tileSel: { backgroundColor: c.ink, zIndex: 1, ...shadow(c.ink, 0.28, 18, 8, 6) },
  tileToday: { borderWidth: 2, borderColor: c.ink },
  tileMon: { fontSize: 11, fontWeight: '600', opacity: 0.7 },
  tileNum: { fontSize: 22, lineHeight: 26, fontWeight: '700' },
  detail: { paddingHorizontal: 16, paddingBottom: 24 },
  dayHead: { paddingTop: 8, paddingHorizontal: 4 },
  dayTitle: { fontSize: 13, fontWeight: '600', color: c.muted },
  h2: { marginTop: 4, fontSize: 22, lineHeight: 28, fontWeight: '700', letterSpacing: -0.22, color: c.text },
  card: { backgroundColor: c.card, borderRadius: 22, ...cardShadow },
  textCard: { marginTop: 10, paddingVertical: 14, paddingHorizontal: 18 },
  rowHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  year: { fontSize: 13, fontWeight: '700', color: c.text },
  tag: { fontSize: 12, color: c.muted },
  body: { marginTop: 6, fontSize: 16, lineHeight: 23, color: c.text },
  empty: { marginTop: 10, height: 46, paddingHorizontal: 18, borderRadius: 16, backgroundColor: c.hair, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  emptyYear: { fontSize: 13, fontWeight: '700', color: c.sub },
  emptyBody: { fontSize: 13, color: c.sub },
  locked: { marginTop: 10, height: 46, paddingHorizontal: 18, borderRadius: 16, borderWidth: 1.5, borderStyle: 'dashed', borderColor: c.grabber, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  lockedYear: { fontSize: 13, fontWeight: '700', color: c.muted },
  lockedRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  lockedBody: { fontSize: 13, color: c.muted },
});
