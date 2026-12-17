import AsyncStorage from '@react-native-async-storage/async-storage';
import type { QuestionLanguage } from './questions';
import { parseKey } from './dates';
import { ANSWER_MAX } from './answerLimits';
import { DEFAULT_REMINDERS, type ReminderSettings } from './reminders';

const ANSWER_PREFIX = '@beep/user/daily-answer/v1/';
const BOOKMARK_PREFIX = '@beep/user/bookmark/v1/';
const START_KEY = '@beep/user/startedOn/v1';
const NAME_KEY = '@beep/user/displayName/v1';
const LANGUAGE_KEY = '@beep/user/questionLanguage/v1';

const LANGUAGES: QuestionLanguage[] = ['system', 'en', 'ko', 'ja', 'zh-CN', 'zh-TW', 'zh-HK', 'pt-BR', 'es', 'fr'];

export async function readAnswers(): Promise<Map<string, string>> {
  const keys = (await AsyncStorage.getAllKeys()).filter(key => key.startsWith(ANSWER_PREFIX));
  const answers = new Map<string, string>();
  if (keys.length === 0) return answers;
  for (const [key, value] of await AsyncStorage.multiGet(keys)) {
    if (value?.trim()) answers.set(key.slice(ANSWER_PREFIX.length), value);
  }
  return answers;
}

export async function writeAnswer(date: string, answer: string) {
  parseKey(date);
  if (answer.length > ANSWER_MAX) throw new Error(`Answer must be ${ANSWER_MAX} characters or fewer`);
  await AsyncStorage.setItem(ANSWER_PREFIX + date, answer);
}

export async function readBookmarks(): Promise<Set<string>> {
  const keys = (await AsyncStorage.getAllKeys()).filter(key => key.startsWith(BOOKMARK_PREFIX));
  return new Set(keys.map(key => key.slice(BOOKMARK_PREFIX.length)));
}

export async function writeBookmark(monthDay: string, on: boolean) {
  if (on) await AsyncStorage.setItem(BOOKMARK_PREFIX + monthDay, '1');
  else await AsyncStorage.removeItem(BOOKMARK_PREFIX + monthDay);
}

export async function readOrCreateStart(today: string): Promise<string> {
  const saved = await AsyncStorage.getItem(START_KEY);
  if (saved) { parseKey(saved); return saved; }
  await AsyncStorage.setItem(START_KEY, today);
  return today;
}

export async function readName(): Promise<string | null> {
  const name = await AsyncStorage.getItem(NAME_KEY);
  return name?.trim() || null;
}

export async function writeName(name: string): Promise<void> {
  await AsyncStorage.setItem(NAME_KEY, name);
}

export async function readLanguage(): Promise<QuestionLanguage> {
  const value = await AsyncStorage.getItem(LANGUAGE_KEY);
  return LANGUAGES.includes(value as QuestionLanguage) ? value as QuestionLanguage : 'system';
}

export async function writeLanguage(language: QuestionLanguage) {
  await AsyncStorage.setItem(LANGUAGE_KEY, language);
}

/** Removes everything Beep stored on this device (answers, bookmarks, name, settings). */
export async function clearAllUserData() {
  const keys = (await AsyncStorage.getAllKeys()).filter(key => key.startsWith('@beep/user/'));
  if (keys.length) await AsyncStorage.multiRemove(keys);
}

const REMINDERS_KEY = '@beep/user/reminders/v1';

export async function readReminders(): Promise<ReminderSettings> {
  const raw = await AsyncStorage.getItem(REMINDERS_KEY);
  if (!raw) return DEFAULT_REMINDERS;
  const saved = JSON.parse(raw) as Partial<ReminderSettings>;
  return {
    ...DEFAULT_REMINDERS,
    ...saved,
    lunch: { ...DEFAULT_REMINDERS.lunch, ...saved.lunch },
    evening: { ...DEFAULT_REMINDERS.evening, ...saved.evening },
  };
}

export async function writeReminders(settings: ReminderSettings) {
  await AsyncStorage.setItem(REMINDERS_KEY, JSON.stringify(settings));
}
