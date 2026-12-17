import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AppState, Linking, StyleSheet, Switch, Text, View } from 'react-native';
import { Press } from '../ui';
import { c, cardShadow } from '../theme';
import { pad2 } from '../dates';
import { hourLabel, timeLabel } from '../i18n';
import { notificationPermission, requestNotificationPermission, type PermissionState, type ReminderSlotId } from '../reminders';
import type { Journal } from '../useJournal';
import { WheelSheet } from './WheelSheet';

const HOURS = Array.from({ length: 24 }, (_, h) => h);
const MINUTES = Array.from({ length: 12 }, (_, i) => i * 5);

/** Me › Reminders: master switch, lunch and evening times, and a hint when iOS notifications are off. */
export function ReminderSettings({ journal, visible }: { journal: Journal; visible: boolean }) {
  const { reminders, setReminders, t, locale } = journal;
  const [permission, setPermission] = useState<PermissionState | null>(null);
  const [editing, setEditing] = useState<ReminderSlotId | null>(null);

  const refresh = useCallback(() => { notificationPermission().then(setPermission).catch(() => {}); }, []);
  // Re-check when the page opens and when coming back from the Settings app.
  useEffect(() => { if (visible) refresh(); }, [visible, refresh]);
  useEffect(() => {
    const sub = AppState.addEventListener('change', state => { if (state === 'active') refresh(); });
    return () => sub.remove();
  }, [refresh]);

  const toggleAll = async (on: boolean) => {
    // Turning on asks iOS for permission the first time. The switch keeps the user's intent even if
    // iOS says no; reminders start as soon as notifications are allowed in Settings.
    setReminders({ enabled: on, prompted: true });
    if (on) { await requestNotificationPermission().catch(() => false); refresh(); }
  };

  const hourItems = useMemo(() => HOURS.map(h => hourLabel(locale, h)), [locale]);
  const minuteItems = useMemo(() => MINUTES.map(pad2), []);
  const slot = editing ? reminders[editing] : null;

  const slots: [ReminderSlotId, string][] = [['lunch', t.lunchReminder], ['evening', t.eveningReminder]];

  return (
    <>
      <View style={[s.card, s.list]}>
        <View style={s.item}>
          <Text style={s.itemText}>{t.remindersOn}</Text>
          <Switch value={reminders.enabled} onValueChange={toggleAll} trackColor={{ true: c.ink }} accessibilityLabel={t.remindersOn} />
        </View>
        {reminders.enabled && slots.map(([id, label]) => {
          const { on, hour, minute } = reminders[id];
          return (
            <View key={id} style={[s.item, s.itemBorder]}>
              <Text style={[s.itemText, !on && { color: c.faint }]}>{label}</Text>
              <View style={s.slotRight}>
                <Press
                  accessibilityLabel={`${label}, ${timeLabel(locale, hour, minute)}, ${t.chooseTime}`}
                  disabled={!on}
                  onPress={() => setEditing(id)}
                  style={[s.timePill, !on && { opacity: 0.4 }]}
                >
                  <Text style={s.timeText}>{timeLabel(locale, hour, minute)}</Text>
                </Press>
                <Switch
                  value={on}
                  onValueChange={value => setReminders({ [id]: { ...reminders[id], on: value } })}
                  trackColor={{ true: c.ink }}
                  accessibilityLabel={label}
                />
              </View>
            </View>
          );
        })}
      </View>
      <Text style={s.note}>{t.reminderNote}</Text>

      {reminders.enabled && permission === 'denied' && (
        <View style={[s.card, s.warn]}>
          <Text style={s.warnTitle}>{t.notificationsOff}</Text>
          <Text style={s.warnBody}>{t.notificationsOffBody}</Text>
          <Press onPress={() => { void Linking.openSettings(); }} style={s.warnBtn}>
            <Text style={s.warnBtnText}>{t.openSettings}</Text>
          </Press>
        </View>
      )}

      <WheelSheet
        visible={editing !== null}
        title={t.chooseTime}
        doneLabel={t.done}
        closeLabel={t.close}
        columns={slot ? [
          { items: hourItems, value: slot.hour, flex: 3 },
          { items: minuteItems, value: Math.round(slot.minute / 5) % 12, flex: 2 },
        ] : []}
        onClose={() => setEditing(null)}
        onDone={([h, m]) => {
          if (editing) setReminders({ [editing]: { ...reminders[editing], hour: HOURS[h], minute: MINUTES[m] } });
          setEditing(null);
        }}
      />
    </>
  );
}

const s = StyleSheet.create({
  card: { backgroundColor: c.card, borderRadius: 22, ...cardShadow },
  list: { marginTop: 18, overflow: 'hidden' },
  item: { minHeight: 54, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  itemBorder: { borderTopWidth: 1, borderTopColor: c.hair },
  itemText: { fontSize: 16, color: c.text },
  slotRight: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  timePill: { minHeight: 34, paddingHorizontal: 12, borderRadius: 10, backgroundColor: c.bg, justifyContent: 'center' },
  timeText: { fontSize: 16, fontWeight: '600', color: c.text, fontVariant: ['tabular-nums'] },
  note: { marginTop: 8, marginHorizontal: 16, fontSize: 12, lineHeight: 16, color: c.sub },
  warn: { marginTop: 16, padding: 18, gap: 6 },
  warnTitle: { fontSize: 16, fontWeight: '700', color: c.text },
  warnBody: { fontSize: 14, lineHeight: 20, color: c.sub },
  warnBtn: { marginTop: 6, alignSelf: 'flex-start', minHeight: 40, paddingHorizontal: 18, borderRadius: 20, backgroundColor: c.ink, justifyContent: 'center' },
  warnBtnText: { fontSize: 15, fontWeight: '600', color: c.white },
});
