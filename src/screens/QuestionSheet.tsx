import React, { useEffect, useRef } from 'react';
import { Animated, Keyboard, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { BookmarkIcon, CheckBadge, CloseIcon } from '../svg/Icons';
import { Press } from '../ui';
import { c, cardShadow, ease, easeOut, shadow, T_FADE, T_MOVE } from '../theme';
import { monthDayLong } from '../i18n';
import { ANSWER_MAX } from '../answerLimits';
import { monthDay } from '../dates';
import type { Journal } from '../useJournal';

export type SheetState = { open: boolean; editing: boolean | null; draft: string };

export function QuestionSheet({ journal, state, setState, height, bottom, onSaved }: {
  journal: Journal;
  state: SheetState;
  setState: (next: Partial<SheetState>) => void;
  height: number;
  bottom: number;
  onSaved?: () => void;
}) {
  const { today, todayKey, t, locale } = journal;
  const answer = journal.answers.get(todayKey) ?? '';
  const done = answer.length > 0;
  const md = monthDay(today.m, today.d);
  const marked = journal.bookmarks.has(md);
  const editing = done ? state.editing === true : true;
  const changed = state.draft.trim().length > 0 && state.draft !== answer;

  const slide = useRef(new Animated.Value(0)).current; // 0 closed, 1 open
  const scrim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.parallel([
      Animated.timing(slide, { toValue: state.open ? 1 : 0, duration: T_MOVE, easing: easeOut, useNativeDriver: true }),
      Animated.timing(scrim, { toValue: state.open ? 1 : 0, duration: T_FADE, easing: ease, useNativeDriver: true }),
    ]).start();
  }, [state.open, slide, scrim]);

  const close = () => {
    Keyboard.dismiss();
    setState({ open: false });
  };
  const save = async () => {
    if (!changed) return;
    try { await journal.saveAnswer(todayKey, state.draft); setState({ editing: null }); onSaved?.(); } catch { /* keep the draft on failure */ }
  };
  const translateY = slide.interpolate({ inputRange: [0, 1], outputRange: [height * 1.05, 0] });
  const bookmarkButton = (
    <Press
      accessibilityLabel={marked ? t.removeBookmark : t.bookmarkQuestion}
      accessibilityState={{ selected: marked }}
      onPress={() => journal.toggleBookmark(md)}
      style={s.mark}
    >
      <BookmarkIcon filled={marked} />
    </Press>
  );

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents={state.open ? 'auto' : 'none'}>
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(20,20,30,0.32)', opacity: scrim }]}>
        <Pressable accessibilityLabel={t.close} style={StyleSheet.absoluteFill} onPress={close} />
      </Animated.View>
      <Animated.View
        accessibilityViewIsModal
        accessibilityLabel={t.todaysQuestion}
        style={[s.sheet, { height, paddingBottom: bottom, transform: [{ translateY }] }]}
      >
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <Pressable style={{ flex: 1 }} onPress={() => Keyboard.dismiss()}>
          <View style={s.grabber} />
          <View style={s.topRow}>
            <Text style={s.date}>{monthDayLong(locale, today.m, today.d)}</Text>
            <Press pressScale={false} accessibilityLabel={t.close} onPress={close} style={s.close}><CloseIcon /></Press>
          </View>
          <View style={s.titleRow}>
            <Text accessibilityRole="header" style={s.h1}>{journal.question(today.m, today.d)}</Text>
          </View>
          <View style={s.card}>
            {editing ? (
              <>
                <TextInput
                  accessibilityLabel={t.yourAnswer}
                  value={state.draft}
                  onChangeText={text => setState({ draft: text.slice(0, ANSWER_MAX) })}
                  maxLength={ANSWER_MAX}
                  multiline
                  placeholder={t.answerPlaceholder}
                  placeholderTextColor={c.faint}
                  textAlignVertical="top"
                  style={s.input}
                />
                <View style={s.foot}>
                  <Text style={[s.counter, { color: state.draft.length >= ANSWER_MAX - 20 ? c.text : c.muted }]}>{state.draft.length} / {ANSWER_MAX}</Text>
                  <View style={s.actions}>
                    {done && state.editing === true && (
                      <Press pressScale={false} onPress={() => setState({ editing: null, draft: '' })} style={s.cancel}><Text style={s.cancelText}>{t.cancel}</Text></Press>
                    )}
                    {bookmarkButton}
                    <Press
                      disabled={!changed}
                      accessibilityState={{ disabled: !changed }}
                      onPress={save}
                      style={[s.save, { backgroundColor: changed ? c.ink : c.hair }]}
                    >
                      <Text style={[s.saveText, { color: changed ? c.white : c.faint }]}>{t.save}</Text>
                    </Press>
                  </View>
                </View>
              </>
            ) : (
              <>
                <Text style={s.answer}>{answer}</Text>
                <View style={s.foot}>
                  <View style={s.savedRow}><CheckBadge /><Text style={s.savedText}>{t.savedFor(today.y)}</Text></View>
                  <View style={s.actions}>
                    {bookmarkButton}
                    <Press onPress={() => setState({ editing: true, draft: answer })} style={s.edit}><Text style={s.editText}>{t.edit}</Text></Press>
                  </View>
                </View>
              </>
            )}
          </View>
          </Pressable>
        </KeyboardAvoidingView>
      </Animated.View>
    </View>
  );
}

const s = StyleSheet.create({
  sheet: {
    position: 'absolute', left: 0, right: 0, bottom: 0, paddingTop: 8, paddingHorizontal: 20, backgroundColor: c.bg,
    borderTopLeftRadius: 28, borderTopRightRadius: 28, ...shadow('#14141E', 0.14, 30, -8, 12),
  },
  grabber: { alignSelf: 'center', width: 40, height: 5, borderRadius: 3, backgroundColor: c.grabber },
  topRow: { marginTop: 8, height: 40, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  date: { fontSize: 15, fontWeight: '600', color: c.sub },
  close: { width: 32, height: 32, borderRadius: 16, backgroundColor: c.border, alignItems: 'center', justifyContent: 'center' },
  titleRow: { marginTop: 10, flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  h1: { flex: 1, fontSize: 28, lineHeight: 35, fontWeight: '700', letterSpacing: -0.56, color: c.text },
  mark: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  card: { marginTop: 18, flex: 1, minHeight: 0, paddingVertical: 18, paddingHorizontal: 20, backgroundColor: c.card, borderRadius: 22, ...cardShadow },
  input: { flex: 1, padding: 0, fontSize: 20, lineHeight: 31, color: c.text },
  answer: { flex: 1, fontSize: 20, lineHeight: 31, color: c.text },
  foot: { paddingTop: 12, borderTopWidth: 1, borderTopColor: c.hair, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  counter: { fontSize: 13, fontVariant: ['tabular-nums'] },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  cancel: { minHeight: 40, paddingHorizontal: 14, justifyContent: 'center' },
  cancelText: { fontSize: 15, color: c.sub },
  save: { minHeight: 40, paddingHorizontal: 22, borderRadius: 20, justifyContent: 'center' },
  saveText: { fontSize: 15, fontWeight: '700' },
  savedRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  savedText: { fontSize: 13, color: c.sub },
  edit: { minHeight: 40, paddingHorizontal: 18, borderRadius: 20, borderWidth: 1, borderColor: c.border, backgroundColor: c.white, justifyContent: 'center' },
  editText: { fontSize: 15, fontWeight: '600', color: c.text },
});
