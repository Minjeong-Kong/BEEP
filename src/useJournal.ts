import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { daysBetween, localToday, monthDay, toKey, type Ymd } from './dates';
import { deviceLocale, loadQuestions, type QuestionLanguage, type QuestionLocale } from './questions';
import { strings, type Strings } from './i18n';
import * as store from './storage';
import { DEFAULT_REMINDERS, syncReminders, type ReminderSettings } from './reminders';

export type Journal = {
  ready: boolean;
  today: Ymd;
  todayKey: string;
  startKey: string;
  dayNumber: number; // Day 1 on the first day
  name: string | null;
  answers: Map<string, string>;
  bookmarks: Set<string>;
  language: QuestionLanguage;
  locale: QuestionLocale; // resolved language for questions and UI text
  t: Strings;
  question: (m: number, d: number) => string;
  saveAnswer: (date: string, answer: string) => Promise<void>;
  saveName: (name: string) => Promise<void>;
  toggleBookmark: (monthDay: string) => void;
  setLanguage: (language: QuestionLanguage) => void;
  deleteAllData: () => Promise<void>;
  reminders: ReminderSettings;
  setReminders: (patch: Partial<ReminderSettings>) => void;
};

function sameDay(a: Ymd, b: Ymd) { return a.y === b.y && a.m === b.m && a.d === b.d; }

export function useJournal(): Journal {
  const [today, setToday] = useState<Ymd>(() => localToday());
  const [startKey, setStartKey] = useState<string | null>(null);
  const [name, setName] = useState<string | null>(null);
  const [answers, setAnswers] = useState(() => new Map<string, string>());
  const [bookmarks, setBookmarks] = useState(() => new Set<string>());
  const [language, setLanguageState] = useState<QuestionLanguage>('system');
  const [questions, setQuestions] = useState<Map<string, string> | null>(null);
  const [reminders, setRemindersState] = useState<ReminderSettings>(DEFAULT_REMINDERS);
  const [foreground, setForeground] = useState(0); // bumps each time the app comes back, to top up reminders
  const todayKey = toKey(today.y, today.m, today.d);

  useEffect(() => {
    let alive = true;
    (async () => {
      const [start, savedAnswers, savedBookmarks, savedName, savedLanguage, savedReminders] = await Promise.all([
        store.readOrCreateStart(todayKey).catch(() => todayKey),
        store.readAnswers().catch(() => new Map<string, string>()),
        store.readBookmarks().catch(() => new Set<string>()),
        store.readName().catch(() => null),
        store.readLanguage().catch(() => 'system' as const),
        store.readReminders().catch(() => DEFAULT_REMINDERS),
      ]);
      if (!alive) return;
      setStartKey(start); setAnswers(savedAnswers); setBookmarks(savedBookmarks); setName(savedName); setLanguageState(savedLanguage); setRemindersState(savedReminders);
    })();
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let alive = true;
    loadQuestions(language).then(map => { if (alive) setQuestions(map); }).catch(() => { if (alive) setQuestions(new Map()); });
    return () => { alive = false; };
  }, [language]);

  // Move to the next day at midnight and when the app comes back to the foreground.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const refresh = () => setToday(prev => { const next = localToday(); return sameDay(prev, next) ? prev : next; });
    const schedule = () => {
      const now = new Date();
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      timer = setTimeout(() => { refresh(); schedule(); }, Math.min(60000, Math.max(1, midnight.getTime() - now.getTime())));
    };
    schedule();
    const sub = AppState.addEventListener('change', state => { if (state === 'active') { refresh(); setForeground(n => n + 1); } });
    return () => { clearTimeout(timer); sub.remove(); };
  }, []);

  const question = useCallback((m: number, d: number) => questions?.get(monthDay(m, d)) ?? '', [questions]);

  const saveAnswer = useCallback(async (date: string, answer: string) => {
    await store.writeAnswer(date, answer);
    setAnswers(prev => { const next = new Map(prev); if (answer.trim()) next.set(date, answer); else next.delete(date); return next; });
  }, []);

  const saveName = useCallback(async (value: string) => {
    const next = value.trim();
    if (!next) return;
    await store.writeName(next);
    setName(next);
  }, []);

  const toggleBookmark = useCallback((md: string) => {
    setBookmarks(prev => {
      const next = new Set(prev);
      const on = !next.has(md);
      if (on) next.add(md); else next.delete(md);
      void store.writeBookmark(md, on).catch(() => {});
      return next;
    });
  }, []);

  const setLanguage = useCallback((value: QuestionLanguage) => {
    setLanguageState(value);
    void store.writeLanguage(value).catch(() => {});
  }, []);

  const setReminders = useCallback((patch: Partial<ReminderSettings>) => {
    setRemindersState(prev => {
      const next = { ...prev, ...patch };
      void store.writeReminders(next).catch(() => {});
      return next;
    });
  }, []);

  // Keep the scheduled notifications in step with settings, today's answer, the language and the date.
  // Runs are chained so a cancel-all from one run never interleaves with another run's scheduling.
  const answeredToday = answers.has(todayKey);
  const syncChain = useRef(Promise.resolve());
  useEffect(() => {
    if (startKey === null || questions === null) return;
    const locale = language === 'system' ? deviceLocale() : language;
    syncChain.current = syncChain.current
      .then(() => syncReminders({ settings: reminders, today, answeredToday, locale, question }))
      .catch(() => {});
  }, [startKey, questions, reminders, today, answeredToday, language, question, foreground]);

  const deleteAllData = useCallback(async () => {
    await store.clearAllUserData();
    const now = localToday();
    const start = await store.readOrCreateStart(toKey(now.y, now.m, now.d));
    setStartKey(start); setAnswers(new Map()); setBookmarks(new Set()); setName(null); setLanguageState('system'); setRemindersState(DEFAULT_REMINDERS);
  }, []);

  return useMemo(() => {
    const start = startKey ?? todayKey;
    const locale = language === 'system' ? deviceLocale() : language;
    return {
      ready: startKey !== null && questions !== null,
      today, todayKey, startKey: start,
      dayNumber: Math.max(0, daysBetween(start, todayKey)) + 1,
      name, answers, bookmarks, language, locale, t: strings(locale), question, saveAnswer, saveName, toggleBookmark, setLanguage, deleteAllData, reminders, setReminders,
    };
  }, [startKey, todayKey, today, questions, name, answers, bookmarks, language, question, saveAnswer, saveName, toggleBookmark, setLanguage, deleteAllData, reminders, setReminders]);
}
