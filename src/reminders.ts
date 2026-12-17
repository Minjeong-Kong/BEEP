// Local daily reminders (iOS). No server: every notification is scheduled on the device.
import * as Notifications from 'expo-notifications';
import { toKey, type Ymd } from './dates';
import type { QuestionLocale } from './questions';
import { REMINDER_LINES } from './reminderCopy';

export type ReminderSlotId = 'lunch' | 'evening';
export type ReminderSlot = { on: boolean; hour: number; minute: number };
export type ReminderSettings = {
  enabled: boolean;   // master switch
  prompted: boolean;  // the "remind me tomorrow?" prompt was already shown
  lunch: ReminderSlot;
  evening: ReminderSlot;
};

export const DEFAULT_REMINDERS: ReminderSettings = {
  enabled: false,
  prompted: false,
  lunch: { on: true, hour: 13, minute: 0 },
  evening: { on: true, hour: 21, minute: 0 },
};

export const REMINDER_KIND = 'daily-question';

// iOS keeps at most 64 pending local notifications per app: 2 a day × 30 days = 60.
// The schedule is topped up every time the app opens, so it never runs dry for an active user.
const DAYS_AHEAD = 30;
const SLOTS: ReminderSlotId[] = ['lunch', 'evening'];

export type PermissionState = 'granted' | 'denied' | 'undetermined';

export async function notificationPermission(): Promise<PermissionState> {
  const p = await Notifications.getPermissionsAsync();
  if (p.granted || p.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL) return 'granted';
  return p.canAskAgain ? 'undetermined' : 'denied';
}

export async function requestNotificationPermission(): Promise<boolean> {
  const current = await notificationPermission();
  if (current !== 'undetermined') return current === 'granted';
  const p = await Notifications.requestPermissionsAsync({ ios: { allowAlert: true, allowSound: true, allowBadge: false } });
  return p.granted;
}

function shuffled<T>(items: readonly T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Replaces every scheduled reminder with a fresh 30-day schedule.
 * Today is skipped once it has an answer; times already past are skipped too.
 */
export async function syncReminders({ settings, today, answeredToday, locale, question }: {
  settings: ReminderSettings;
  today: Ymd;
  answeredToday: boolean;
  locale: QuestionLocale;
  question: (m: number, d: number) => string;
}) {
  await Notifications.cancelAllScheduledNotificationsAsync();
  if (!settings.enabled) return;
  const slots = SLOTS.filter(id => settings[id].on);
  if (slots.length === 0) return;
  if ((await notificationPermission()) !== 'granted') return;

  // Draw titles from a shuffled deck so the same line never repeats until all 50 were used.
  const lines = REMINDER_LINES[locale];
  let deck: string[] = [];
  const nextLine = () => { if (deck.length === 0) deck = shuffled(lines); return deck.pop()!; };

  const soon = Date.now() + 60_000;
  const requests: Promise<string>[] = [];
  for (let i = 0; i < DAYS_AHEAD; i += 1) {
    if (i === 0 && answeredToday) continue;
    const day = new Date(today.y, today.m, today.d + i);
    const key = toKey(day.getFullYear(), day.getMonth(), day.getDate());
    for (const id of slots) {
      const { hour, minute } = settings[id];
      const when = new Date(day.getFullYear(), day.getMonth(), day.getDate(), hour, minute);
      if (when.getTime() < soon) continue;
      requests.push(Notifications.scheduleNotificationAsync({
        identifier: `beep-${key}-${id}`,
        content: {
          title: nextLine(),
          body: question(day.getMonth(), day.getDate()),
          sound: 'default',
          data: { kind: REMINDER_KIND, date: key },
        },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: when },
      }));
    }
  }
  await Promise.all(requests);
}
