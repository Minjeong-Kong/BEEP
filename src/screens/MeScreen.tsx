import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, useWindowDimensions, View } from 'react-native';
import { AnswerCounter } from '../svg/AnswerCounter';
import { CheckMark, ChevronLeft, ChevronRight } from '../svg/Icons';
import { Press } from '../ui';
import { c, cardShadow, easeOut, MONTHS, T_MOVE } from '../theme';
import { parseKey } from '../dates';
import { deviceLocale, type QuestionLanguage, type QuestionLocale } from '../questions';
import type { Journal } from '../useJournal';

const LANGS: [QuestionLocale, string][] = [
  ['en', 'English'], ['ko', '한국어'], ['ja', '日本語'], ['zh-CN', '简体中文'],
  ['zh-TW', '繁體中文 (台灣)'], ['zh-HK', '繁體中文 (香港)'], ['pt-BR', 'Português (Brasil)'], ['es', 'Español'], ['fr', 'Français'],
];

const LANGUAGE_COPY: Record<QuestionLocale, { title: string; question: string; system: string }> = {
  en: { title: 'Language', question: 'Question language', system: 'Follow device language' },
  ko: { title: '언어', question: '질문 언어', system: '기기 언어 따르기' },
  ja: { title: '言語', question: '質問の言語', system: '端末の言語に合わせる' },
  'zh-CN': { title: '语言', question: '问题语言', system: '跟随设备语言' },
  'zh-TW': { title: '語言', question: '問題語言', system: '跟隨裝置語言' },
  'zh-HK': { title: '語言', question: '問題語言', system: '跟隨裝置語言' },
  'pt-BR': { title: 'Idioma', question: 'Idioma das perguntas', system: 'Usar o idioma do dispositivo' },
  es: { title: 'Idioma', question: 'Idioma de las preguntas', system: 'Usar el idioma del dispositivo' },
  fr: { title: 'Langue', question: 'Langue des questions', system: 'Utiliser la langue de l’appareil' },
};

export function MeScreen({ journal, top, active }: { journal: Journal; top: number; active: boolean }) {
  const { width } = useWindowDimensions();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [nameDraft, setNameDraft] = useState<string | null>(null);
  const [savingName, setSavingName] = useState(false);
  const [nameError, setNameError] = useState(false);
  const push = useRef(new Animated.Value(0)).current;
  const nameInput = useRef<React.ComponentRef<typeof TextInput>>(null);

  useEffect(() => {
    Animated.timing(push, { toValue: settingsOpen ? 1 : 0, duration: T_MOVE, easing: easeOut, useNativeDriver: true }).start();
  }, [settingsOpen, push]);

  const name = journal.name ?? 'You';
  const copy = LANGUAGE_COPY[journal.language === 'system' ? deviceLocale() : journal.language];
  const languageOptions: [QuestionLanguage, string][] = [['system', copy.system], ...LANGS];
  const start = parseKey(journal.startKey);
  const translateX = push.interpolate({ inputRange: [0, 1], outputRange: [0, -width] });
  const canSaveName = !!nameDraft?.trim() && !savingName;

  const showNameEditor = useCallback(() => nameInput.current?.focus(), []);
  const closeNameEditor = () => setNameDraft(null);

  const saveName = async () => {
    if (!canSaveName || nameDraft === null) return;
    setSavingName(true);
    setNameError(false);
    try {
      await journal.saveName(nameDraft);
      closeNameEditor();
    } catch {
      setNameError(true);
    } finally {
      setSavingName(false);
    }
  };

  return (
    <View style={s.root}>
      <Animated.View style={[s.track, { width: width * 2, transform: [{ translateX }] }]}>
        <ScrollView style={{ width }} contentContainerStyle={[s.pane, s.mainContent, { paddingTop: top }]} keyboardShouldPersistTaps="handled" importantForAccessibility={settingsOpen ? 'no-hide-descendants' : 'auto'} accessibilityElementsHidden={settingsOpen}>
          <View style={s.header}><Text accessibilityRole="header" style={s.h1}>Me</Text></View>
          <Press
            accessibilityLabel={`Edit display name, ${name}`}
            accessibilityState={{ expanded: nameDraft !== null }}
            onPress={() => {
              setNameError(false);
              setNameDraft(journal.name ?? '');
            }}
            disabled={nameDraft !== null}
            style={[s.card, s.profile]}
          >
            <View style={s.avatar}><Text style={s.avatarText}>{Array.from(name)[0]?.toUpperCase()}</Text></View>
            <View style={s.profileDetails}>
              <Text style={s.name} numberOfLines={1}>{name}</Text>
              <Text style={s.since}>Writing since {MONTHS[start.m]} {start.y}</Text>
            </View>
            <ChevronRight size={16} color={c.faint} />
          </Press>
          <View style={[s.card, s.list]}>
            <View style={s.item}><Text style={[s.itemText, { color: c.faint }]}>Shop</Text><View style={s.soon}><Text style={s.soonText}>Soon</Text></View></View>
            <Press pressScale={false} onPress={() => setSettingsOpen(true)} style={[s.item, s.itemBorder]}><Text style={s.itemText}>{copy.title}</Text><ChevronRight size={16} color={c.faint} /></Press>
            <View style={[s.item, s.itemBorder]}><Text style={s.itemText}>Font licenses</Text><ChevronRight size={16} color={c.faint} /></View>
          </View>
          <View style={s.counter}>
            <AnswerCounter count={journal.answers.size} width={Math.min(360, Math.max(0, width - 32))} active={active && !settingsOpen} />
          </View>
        </ScrollView>

        <View style={[s.pane, { width, paddingTop: top }]} importantForAccessibility={settingsOpen ? 'auto' : 'no-hide-descendants'} accessibilityElementsHidden={!settingsOpen}>
          <View style={s.navBar}>
            <Press pressScale={false} accessibilityLabel="Back to Me" onPress={() => setSettingsOpen(false)} style={s.back}><ChevronLeft size={22} color={c.text} /><Text style={s.backText}>Me</Text></Press>
            <Text accessibilityRole="header" style={s.navTitle}>{copy.title}</Text>
            <View style={{ width: 56 }} />
          </View>
          <Text style={s.section}>{copy.question}</Text>
          <View style={[s.card, s.list]} accessibilityRole="radiogroup" accessibilityLabel={copy.question}>
            {languageOptions.map(([id, label], i) => {
              const on = journal.language === id;
              return (
                <Press key={id} pressScale={false} accessibilityRole="radio" accessibilityState={{ checked: on }} onPress={() => journal.setLanguage(id)} style={[s.lang, i > 0 && s.itemBorder]}>
                  <Text style={s.itemText}>{label}</Text>
                  <View style={{ opacity: on ? 1 : 0 }}><CheckMark /></View>
                </Press>
              );
            })}
          </View>
        </View>
      </Animated.View>
      <Modal
        visible={nameDraft !== null}
        transparent
        animationType="fade"
        onShow={showNameEditor}
        onRequestClose={() => { if (!savingName) closeNameEditor(); }}
      >
        <KeyboardAvoidingView style={s.nameOverlay} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <Pressable
            accessibilityLabel="Close name editor"
            disabled={savingName}
            onPress={closeNameEditor}
            style={StyleSheet.absoluteFill}
          />
          {nameDraft !== null && (
            <View accessibilityViewIsModal style={[s.card, s.nameEditor]}>
              <Text accessibilityRole="header" style={s.nameTitle}>Edit display name</Text>
              <TextInput
                ref={nameInput}
                accessibilityLabel="Display name"
                value={nameDraft}
                onChangeText={setNameDraft}
                onSubmitEditing={saveName}
                returnKeyType="done"
                style={s.nameInput}
              />
              {nameError && <Text accessibilityRole="alert" style={s.since}>Couldn’t save your name. Try again.</Text>}
              <View style={s.nameActions}>
                <Press disabled={savingName} onPress={closeNameEditor} style={s.nameAction}><Text style={s.itemText}>Cancel</Text></Press>
                <Press disabled={!canSaveName} onPress={saveName} style={[s.nameAction, { backgroundColor: canSaveName ? c.ink : c.hair }]}><Text style={[s.itemText, { color: canSaveName ? c.white : c.faint }]}>{savingName ? 'Saving…' : 'Save'}</Text></Press>
              </View>
            </View>
          )}
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, overflow: 'hidden' },
  track: { flex: 1, flexDirection: 'row' },
  pane: { paddingHorizontal: 16 },
  mainContent: { flexGrow: 1 },
  counter: { marginTop: 'auto', paddingTop: 12, alignItems: 'center' },
  header: { paddingTop: 8, paddingHorizontal: 4 },
  h1: { fontSize: 34, lineHeight: 41, fontWeight: '700', letterSpacing: -0.68, color: c.text },
  card: { backgroundColor: c.card, borderRadius: 22, ...cardShadow },
  profile: { marginTop: 16, paddingVertical: 18, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', gap: 14 },
  profileDetails: { flex: 1, minWidth: 0 },
  avatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: c.ink, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: c.white, fontSize: 20, fontWeight: '700' },
  name: { fontSize: 19, fontWeight: '700', color: c.text },
  since: { marginTop: 3, fontSize: 13, color: c.sub },
  nameOverlay: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: 'rgba(20,20,30,0.32)' },
  nameEditor: { width: '100%', maxWidth: 360, padding: 20, gap: 12 },
  nameTitle: { fontSize: 22, fontWeight: '700', color: c.text },
  nameInput: { minHeight: 48, borderWidth: 1, borderColor: c.border, borderRadius: 14, paddingHorizontal: 14, fontSize: 16, color: c.text, backgroundColor: c.card },
  nameActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8 },
  nameAction: { minHeight: 44, borderRadius: 22, justifyContent: 'center', paddingHorizontal: 18 },
  list: { marginTop: 12, overflow: 'hidden' },
  item: { height: 54, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  itemBorder: { borderTopWidth: 1, borderTopColor: c.hair },
  itemText: { fontSize: 16, color: c.text },
  soon: { paddingVertical: 3, paddingHorizontal: 9, borderRadius: 10, backgroundColor: c.bg },
  soonText: { fontSize: 12, fontWeight: '600', color: c.sub },
  navBar: { height: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  back: { minHeight: 44, paddingHorizontal: 4, flexDirection: 'row', alignItems: 'center', gap: 2 },
  backText: { fontSize: 17, color: c.text },
  navTitle: { fontSize: 17, fontWeight: '600', color: c.text },
  section: { marginTop: 18, marginHorizontal: 16, marginBottom: 8, fontSize: 13, color: c.sub },
  lang: { height: 46, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});
