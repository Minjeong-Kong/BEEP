import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { BookmarkIcon, ChevronDown, LockIcon } from '../svg/Icons';
import { Press } from '../ui';
import { c, cardShadow, easeOut, ease, shadow } from '../theme';
import { dateMedium, monthDayLong, monthLong, monthShort } from '../i18n';
import { daysInMonth, existsInYear, monthDay, parseKey, toKey } from '../dates';
import type { Journal } from '../useJournal';
import { WheelSheet } from './WheelSheet';

const TILE_W = 58;
const GAP = 8;
const STRIP_PAD = 20;

type Row =
  | { kind: 'text'; y: number; body: string; tag: string }
  | { kind: 'empty'; y: number; body: string }
  | { kind: 'locked'; y: number; body: string };

type Filter = 'all' | 'bookmarked';
type MD = { m: number; d: number };

/** First entry on or after (m, d) in calendar order, wrapping to the first one. */
function nearest(list: MD[], m: number, d: number): MD {
  const target = monthDay(m, d);
  return list.find(x => monthDay(x.m, x.d) >= target) ?? list[0];
}

export function DiaryScreen({ journal, top, active }: { journal: Journal; top: number; active: boolean }) {
  const { width } = useWindowDimensions();
  const { today, todayKey, answers, bookmarks, t, locale } = journal;
  const [month, setMonth] = useState(today.m);
  const [day, setDay] = useState(today.d);
  const monthName = monthLong(locale, month);
  const monthNames = useMemo(() => Array.from({ length: 12 }, (_, i) => monthLong(locale, i)), [locale]);
  const [filter, setFilter] = useState<Filter>('all');
  const [pickerOpen, setPickerOpen] = useState(false);
  const bookmarked = filter === 'bookmarked';
  const strip = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const detX = useRef(new Animated.Value(0)).current;
  const detOp = useRef(new Animated.Value(1)).current;

  // 5-year window: the start year and the four after it, then the next five, and so on.
  const startYear = parseKey(journal.startKey).y;
  const firstYear = startYear + 5 * Math.floor(Math.max(0, today.y - startYear) / 5);
  const years = [0, 1, 2, 3, 4].map(i => firstYear + i);
  const viewYear = today.y;
  const count = Math.max(...years.map(y => daysInMonth(y, month))); // Feb 29 shows when a leap year is in the window

  // Tiles in the strip: every day of the month, or every bookmarked day of the year.
  const days: MD[] = useMemo(() => bookmarked
    ? [...bookmarks].sort().map(md => ({ m: Number(md.slice(0, 2)) - 1, d: Number(md.slice(3, 5)) }))
    : Array.from({ length: count }, (_, i) => ({ m: month, d: i + 1 })),
  [bookmarked, bookmarks, count, month]);
  const selIndex = days.findIndex(x => x.m === month && x.d === day);

  const centerOn = useCallback((index: number, animated: boolean) => {
    if (index < 0) return;
    const x = STRIP_PAD + index * (TILE_W + GAP) - (width - TILE_W) / 2;
    strip.current?.scrollTo({ x: Math.max(0, x), animated });
  }, [width]);

  useEffect(() => { centerOn(selIndex, true); }, [month, day, filter, centerOn]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (active) centerOn(selIndex, false); }, [active]); // eslint-disable-line react-hooks/exhaustive-deps

  const selectDay = (m: number, d: number, dir: number) => {
    setMonth(m); setDay(d);
    detX.setValue(dir * 36); detOp.setValue(0);
    Animated.parallel([
      Animated.timing(detX, { toValue: 0, duration: 360, easing: easeOut, useNativeDriver: true }),
      Animated.timing(detOp, { toValue: 1, duration: 250, easing: ease, useNativeDriver: true }),
    ]).start();
  };

  // In Bookmarked mode, keep the selection on a bookmarked day (also after one is removed).
  useEffect(() => {
    if (bookmarked && days.length > 0 && selIndex < 0) {
      const p = nearest(days, month, day);
      selectDay(p.m, p.d, 0);
    }
  }, [bookmarked, days, selIndex]); // eslint-disable-line react-hooks/exhaustive-deps

  const pickMonth = (m: number) => {
    setPickerOpen(false);
    if (m !== month) selectDay(m, m === today.m ? today.d : 1, m > month ? 1 : -1);
  };

  const isFutureThisYear = (m: number, d: number) => toKey(viewYear, m, d) > todayKey;
  const isToday = (m: number, d: number) => m === today.m && d === today.d;

  const rows: Row[] = useMemo(() => years.map(y => {
    const exists = existsInYear(y, month, day);
    const key = toKey(y, month, day);
    const answer = exists ? answers.get(key) : undefined;
    if (key > todayKey) {
      return y > today.y
        ? { kind: 'locked', y, body: t.opens(dateMedium(locale, y, month, day)) }
        : { kind: 'empty', y, body: t.comingUp };
    }
    return answer
      ? { kind: 'text', y, body: answer, tag: key === todayKey ? t.todayTag : '' }
      : { kind: 'empty', y, body: t.notWritten };
  }), [years.join(), month, day, answers, todayKey, today.y, t, locale]); // eslint-disable-line react-hooks/exhaustive-deps

  const offsets = useMemo(() => days.map((_, i) => Math.max(0, STRIP_PAD + i * (TILE_W + GAP) - (width - TILE_W) / 2)), [days, width]);
  const emptyBookmarks = bookmarked && days.length === 0;

  return (
    <View style={[s.root, { paddingTop: top }]}>
      <View style={s.header}>
        {bookmarked ? (
          <View style={s.titleRow}>
            <Text accessibilityRole="header" accessibilityLiveRegion="polite" numberOfLines={1} style={s.h1}>{t.bookmarks}</Text>
          </View>
        ) : (
          // The month title itself opens the month picker.
          <Press
            accessibilityLabel={t.chooseMonthA11y(monthName)}
            accessibilityState={{ expanded: pickerOpen }}
            hitSlop={8}
            onPress={() => setPickerOpen(true)}
            style={s.titleRow}
          >
            <Text accessibilityLiveRegion="polite" numberOfLines={1} style={s.h1}>{monthName}</Text>
            <View style={[s.caret, pickerOpen && { transform: [{ rotate: '180deg' }] }]}>
              <ChevronDown size={18} color={c.muted} />
            </View>
          </Press>
        )}
        <View style={s.segment} accessibilityRole="radiogroup" accessibilityLabel={t.show}>
          <Press pressScale={false} accessibilityRole="radio" accessibilityState={{ checked: !bookmarked }} onPress={() => setFilter('all')} style={[s.segBtn, !bookmarked && s.segOn]}>
            <Text style={[s.segText, { color: bookmarked ? c.sub : c.white }]}>{t.all}</Text>
          </Press>
          <Press pressScale={false} accessibilityRole="radio" accessibilityLabel={t.bookmarked} accessibilityState={{ checked: bookmarked }} onPress={() => setFilter('bookmarked')} style={[s.segBtn, bookmarked && s.segOn]}>
            <BookmarkIcon size={16} filled={bookmarked} color={bookmarked ? c.white : c.sub} />
          </Press>
        </View>
      </View>

      {emptyBookmarks ? (
        <View style={s.emptyState}>
          <BookmarkIcon size={28} filled={false} color={c.faint} />
          <Text style={s.emptyTitle}>{t.noBookmarks}</Text>
          <Text style={s.emptyHint}>{t.noBookmarksHint}</Text>
        </View>
      ) : (<>

      <ScrollView
        ref={strip}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToOffsets={offsets}
        decelerationRate="fast"
        accessibilityLabel={bookmarked ? t.bookmarkedDaysA11y : t.daysOfA11y(monthName)}
        style={s.strip}
        contentContainerStyle={s.stripContent}
      >
        {days.map(({ m, d }, i) => {
          const sel = i === selIndex, fut = isFutureThisYear(m, d), td = isToday(m, d);
          const written = answers.has(toKey(viewYear, m, d));
          return (
            <Press
              key={`${m}-${d}`}
              pressScale={false}
              accessibilityRole="button"
              accessibilityState={{ selected: sel }}
              accessibilityLabel={`${monthDayLong(locale, m, d)}${written ? t.writtenA11y : ''}${td ? t.todayA11y : ''}`}
              onPress={() => { if (!sel) selectDay(m, d, i > selIndex ? 1 : -1); }}
              style={[s.tile, sel ? s.tileSel : s.tileIdle, td && !sel && s.tileToday]}
            >
              <Text style={[s.tileMon, { color: sel ? c.white : fut ? c.future : c.ink }]}>{monthShort(locale, m)}</Text>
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
          <Text style={s.dayTitle}>{monthDayLong(locale, month, day)}</Text>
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
      </>)}

      <WheelSheet
        visible={pickerOpen}
        title={t.chooseMonth}
        doneLabel={t.done}
        closeLabel={t.closeMonthPicker}
        columns={[{ items: monthNames, value: month, marked: today.m }]}
        onClose={() => setPickerOpen(false)}
        onDone={([m]) => pickMonth(m)}
      />
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, overflow: 'hidden' },
  header: { paddingTop: 8, paddingRight: 16, paddingLeft: 20, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12 },
  titleRow: { flexShrink: 1, flexDirection: 'row', alignItems: 'center', gap: 6 },
  h1: { flexShrink: 1, marginTop: 2, fontSize: 34, lineHeight: 41, fontWeight: '700', letterSpacing: -0.68, color: c.text },
  caret: { marginTop: 6 },
  segment: { marginBottom: 3, padding: 3, borderRadius: 19, backgroundColor: c.white, flexDirection: 'row', ...shadow(c.ink, 0.08, 2, 1, 1) },
  segBtn: { height: 30, minWidth: 44, paddingHorizontal: 12, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  segOn: { backgroundColor: c.ink },
  segText: { fontSize: 14, fontWeight: '600' },
  emptyState: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 32, paddingBottom: 60 },
  emptyTitle: { marginTop: 4, fontSize: 17, fontWeight: '700', color: c.text },
  emptyHint: { fontSize: 14, lineHeight: 20, color: c.sub, textAlign: 'center' },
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
