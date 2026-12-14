import { Asset } from 'expo-asset';
import { File } from 'expo-file-system';
import { Platform } from 'react-native';

// Question CSV files: assets/data/daily_questions*.csv (code,date,question)
export type QuestionLocale = 'ko' | 'en' | 'ja' | 'zh-CN' | 'zh-TW' | 'zh-HK' | 'pt-BR' | 'es' | 'fr';
export type QuestionLanguage = QuestionLocale | 'system';

const files: Record<QuestionLocale, number> = {
  ko: require('../assets/data/daily_questions.csv'),
  en: require('../assets/data/daily_questions_en.csv'),
  ja: require('../assets/data/daily_questions_ja.csv'),
  'zh-CN': require('../assets/data/daily_questions_zh-CN.csv'),
  'zh-TW': require('../assets/data/daily_questions_zh-TW.csv'),
  'zh-HK': require('../assets/data/daily_questions_zh-HK.csv'),
  'pt-BR': require('../assets/data/daily_questions_pt-BR.csv'),
  es: require('../assets/data/daily_questions_es.csv'),
  fr: require('../assets/data/daily_questions_fr.csv'),
};

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') { field += '"'; i += 1; }
      else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"' && field.length === 0) quoted = true;
    else if (ch === ',') { row.push(field); field = ''; }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i += 1;
      row.push(field);
      if (row.some(v => v.length > 0)) rows.push(row);
      row = []; field = '';
    } else field += ch;
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    if (row.some(v => v.length > 0)) rows.push(row);
  }
  return rows;
}

export function parseQuestions(csv: string): Map<string, string> {
  const rows = parseCsv(csv.replace(/^﻿/, ''));
  const header = rows.shift() ?? [];
  const dateCol = header.indexOf('date');
  const questionCol = header.indexOf('question');
  if (dateCol < 0 || questionCol < 0) throw new Error('Question CSV needs date and question columns');
  const map = new Map<string, string>();
  for (const row of rows) {
    const date = row[dateCol]?.trim();
    const question = row[questionCol]?.trim();
    if (date && question) map.set(date, question);
  }
  return map;
}

export function resolveLocale(locale: string): QuestionLocale {
  const [language, ...subtags] = locale.toLowerCase().replaceAll('_', '-').split('-');
  switch (language) {
    case 'ko': case 'ja': case 'es': case 'fr': return language;
    case 'pt': return 'pt-BR';
    case 'zh': {
      if (subtags.includes('hans') || subtags.includes('cn') || subtags.includes('sg')) return 'zh-CN';
      if (subtags.includes('hk') || subtags.includes('mo')) return 'zh-HK';
      if (subtags.includes('hant') || subtags.includes('tw')) return 'zh-TW';
      return 'en';
    }
    default: return 'en';
  }
}

export function deviceLocale(): QuestionLocale {
  const tag = Platform.OS === 'web' && typeof navigator !== 'undefined' ? navigator.language : Intl.DateTimeFormat().resolvedOptions().locale;
  return resolveLocale(tag);
}

const cache = new Map<QuestionLocale, Promise<Map<string, string>>>();

async function load(locale: QuestionLocale) {
  const [asset] = await Asset.loadAsync(files[locale]);
  if (!asset) throw new Error('Question CSV was not loaded');
  let csv: string;
  if (Platform.OS === 'web') {
    const response = await fetch(asset.uri);
    if (!response.ok) throw new Error(`Question CSV request failed (${response.status})`);
    csv = await response.text();
  } else {
    csv = await new File(asset.localUri ?? asset.uri).text();
  }
  return parseQuestions(csv);
}

export function loadQuestions(language: QuestionLanguage): Promise<Map<string, string>> {
  const locale = language === 'system' ? deviceLocale() : language;
  let pending = cache.get(locale);
  if (!pending) {
    pending = load(locale).catch(error => { cache.delete(locale); throw error; });
    cache.set(locale, pending);
  }
  return pending;
}
