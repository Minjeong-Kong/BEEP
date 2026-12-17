import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Alert, Animated, KeyboardAvoidingView, Linking, Modal, Platform, Pressable, ScrollView, Share, StyleSheet, Text, TextInput, useWindowDimensions, View } from 'react-native';
import Constants from 'expo-constants';
import { APP_INFO } from '../appInfo';
import { CheckMark, ChevronLeft, ChevronRight } from '../svg/Icons';
import { Press } from '../ui';
import { c, cardShadow, easeOut, T_MOVE } from '../theme';
import { monthYear, type Strings } from '../i18n';
import { parseKey } from '../dates';
import type { QuestionLanguage, QuestionLocale } from '../questions';
import type { Journal } from '../useJournal';
import { ReminderSettings } from './ReminderSettings';

const LANGS: [QuestionLocale, string][] = [
  ['en', 'English'], ['ko', '한국어'], ['ja', '日本語'], ['zh-CN', '简体中文'],
  ['zh-TW', '繁體中文 (台灣)'], ['zh-HK', '繁體中文 (香港)'], ['pt-BR', 'Português (Brasil)'], ['es', 'Español'], ['fr', 'Français'],
];


const APP_VERSION = Constants.expoConfig?.version ?? '—';
const STORE_REVIEW_URL = Platform.select({
  ios: APP_INFO.iosAppId ? `itms-apps://apps.apple.com/app/id${APP_INFO.iosAppId}?action=write-review` : '',
  android: APP_INFO.androidPackage ? `market://details?id=${APP_INFO.androidPackage}` : '',
  default: '',
});

/** Links not filled in yet: hidden in release builds, visible (with a warning on tap) while developing. */
const showLink = (url: string) => !!url || __DEV__;
async function openLink(url: string, t: Strings) {
  if (!url) { Alert.alert('Not set up yet', 'Add this link in src/appInfo.ts before release.'); return; } // dev-only message
  try { await Linking.openURL(url); } catch { Alert.alert(t.cantOpenLink, url); }
}

type SubPage = 'reminders' | 'language' | 'fonts';

function Row({ label, onPress, first, danger, value }: { label: string; onPress?: () => void; first?: boolean; danger?: boolean; value?: string }) {
  const content = (
    <>
      <Text style={[s.itemText, danger && { color: c.danger }]}>{label}</Text>
      {value !== undefined
        ? <Text style={s.value}>{value}</Text>
        : <ChevronRight size={16} color={c.faint} />}
    </>
  );
  return onPress
    ? <Press pressScale={false} accessibilityRole="button" onPress={onPress} style={[s.item, !first && s.itemBorder]}>{content}</Press>
    : <View style={[s.item, !first && s.itemBorder]}>{content}</View>;
}

export function MeScreen({ journal, top }: { journal: Journal; top: number }) {
  const { width } = useWindowDimensions();
  const [settingsOpen, setSettingsOpen] = useState(false);
  // Which page slides in from the right. Kept after closing so it stays visible while sliding out.
  const [page, setPage] = useState<SubPage>('language');
  const openPage = (next: SubPage) => { setPage(next); setSettingsOpen(true); };
  const [nameDraft, setNameDraft] = useState<string | null>(null);
  const [savingName, setSavingName] = useState(false);
  const [nameError, setNameError] = useState(false);
  const push = useRef(new Animated.Value(0)).current;
  const nameInput = useRef<React.ComponentRef<typeof TextInput>>(null);

  useEffect(() => {
    Animated.timing(push, { toValue: settingsOpen ? 1 : 0, duration: T_MOVE, easing: easeOut, useNativeDriver: true }).start();
  }, [settingsOpen, push]);

  const { t, locale } = journal;
  const name = journal.name ?? t.you;
  const languageOptions: [QuestionLanguage, string][] = [['system', t.followDevice], ...LANGS];
  const start = parseKey(journal.startKey);
  const translateX = push.interpolate({ inputRange: [0, 1], outputRange: [0, -width] });
  const canSaveName = !!nameDraft?.trim() && !savingName;

  const exportAnswers = async () => {
    const keys = [...journal.answers.keys()].sort();
    if (keys.length === 0) { Alert.alert(t.nothingToExport, t.nothingToExportBody); return; }
    const body = keys.map(key => {
      const { m, d } = parseKey(key);
      return `${key}\nQ. ${journal.question(m, d)}\nA. ${journal.answers.get(key)}`;
    }).join('\n\n');
    try { await Share.share({ title: t.exportTitle, message: body }); } catch { /* user dismissed */ }
  };

  const confirmDeleteAll = () => {
    Alert.alert(
      t.deleteTitle,
      t.deleteBody(journal.answers.size),
      [
        { text: t.cancel, style: 'cancel' },
        { text: t.del, style: 'destructive', onPress: () => {
          journal.deleteAllData().catch(() => Alert.alert(t.deleteFailed, t.tryAgain));
        } },
      ],
    );
  };

  const contactSupport = () => openLink(APP_INFO.supportEmail
    ? `mailto:${APP_INFO.supportEmail}?subject=${encodeURIComponent(`Beep feedback (v${APP_VERSION}, ${Platform.OS}, ${locale})`)}`
    : '', t);

  const aboutRows: { label: string; onPress?: () => void; value?: string }[] = [
    ...(showLink(APP_INFO.supportEmail) ? [{ label: t.sendFeedback, onPress: contactSupport }] : []),
    ...(showLink(STORE_REVIEW_URL) ? [{ label: t.rate, onPress: () => openLink(STORE_REVIEW_URL, t) }] : []),
    ...(showLink(APP_INFO.privacyUrl) ? [{ label: t.privacy, onPress: () => openLink(APP_INFO.privacyUrl, t) }] : []),
    ...(showLink(APP_INFO.termsUrl) ? [{ label: t.terms, onPress: () => openLink(APP_INFO.termsUrl, t) }] : []),
    { label: t.version, value: APP_VERSION },
  ];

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
          <View style={s.header}><Text accessibilityRole="header" style={s.h1}>{t.me}</Text></View>
          <Press
            accessibilityLabel={t.editNameA11y(name)}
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
              <Text style={s.since}>{t.writingSince(monthYear(locale, start.y, start.m))}</Text>
            </View>
            <ChevronRight size={16} color={c.faint} />
          </Press>
          <View style={[s.card, s.list]}>
            <Row first label={t.reminders} onPress={() => openPage('reminders')} />
            <Row label={t.language} onPress={() => openPage('language')} />
            <Row label={t.fontLicenses} onPress={() => openPage('fonts')} />
          </View>

          <Text style={s.section}>{t.about}</Text>
          <View style={[s.card, s.list, s.listTight]}>
            {aboutRows.map((r, i) => <Row key={r.label} first={i === 0} {...r} />)}
          </View>

          <Text style={s.section}>{t.yourData}</Text>
          <View style={[s.card, s.list, s.listTight]}>
            <Row first label={t.exportAnswers} onPress={exportAnswers} />
            <Row danger label={t.deleteAll} onPress={confirmDeleteAll} />
          </View>
          <Text style={s.note}>{t.localNote}</Text>
        </ScrollView>

        <ScrollView style={{ width }} contentContainerStyle={[s.pane, s.mainContent, { paddingTop: top }]} importantForAccessibility={settingsOpen ? 'auto' : 'no-hide-descendants'} accessibilityElementsHidden={!settingsOpen}>
          <View style={s.navBar}>
            <Press pressScale={false} accessibilityLabel={t.me} onPress={() => setSettingsOpen(false)} style={s.back}><ChevronLeft size={22} color={c.text} /><Text style={s.backText}>{t.me}</Text></Press>
            <Text accessibilityRole="header" numberOfLines={1} style={s.navTitle}>{{ reminders: t.reminders, language: t.language, fonts: t.fontLicenses }[page]}</Text>
            <View style={{ width: 56 }} />
          </View>
          {page === 'reminders' ? (
            <ReminderSettings journal={journal} visible={settingsOpen && page === 'reminders'} />
          ) : page === 'language' ? (<>
            <Text style={s.section}>{t.questionLanguage}</Text>
            <View style={[s.card, s.list, s.listTight]} accessibilityRole="radiogroup" accessibilityLabel={t.questionLanguage}>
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
          </>) : (<>
            <Text style={[s.note, s.fontsIntro]}>{t.fontsIntro}</Text>
            <View style={[s.card, s.list, s.fontCard]}>
              <Text style={s.fontName}>{t.systemFont}</Text>
              <Text style={s.fontBody}>{t.systemFontBody}</Text>
              <View style={s.fontDivider} />
              <Text style={s.fontName}>{t.monoFont}</Text>
              <Text style={s.fontBody}>{t.monoFontBody}</Text>
            </View>
            <Text style={s.note}>{t.fontsNotice}</Text>
          </>)}
        </ScrollView>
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
            accessibilityLabel={t.closeNameEditor}
            disabled={savingName}
            onPress={closeNameEditor}
            style={StyleSheet.absoluteFill}
          />
          {nameDraft !== null && (
            <View accessibilityViewIsModal style={[s.card, s.nameEditor]}>
              <Text accessibilityRole="header" style={s.nameTitle}>{t.editDisplayName}</Text>
              <TextInput
                ref={nameInput}
                accessibilityLabel={t.displayName}
                value={nameDraft}
                onChangeText={setNameDraft}
                onSubmitEditing={saveName}
                returnKeyType="done"
                style={s.nameInput}
              />
              {nameError && <Text accessibilityRole="alert" style={s.since}>{t.nameError}</Text>}
              <View style={s.nameActions}>
                <Press disabled={savingName} onPress={closeNameEditor} style={s.nameAction}><Text style={s.itemText}>{t.cancel}</Text></Press>
                <Press disabled={!canSaveName} onPress={saveName} style={[s.nameAction, { backgroundColor: canSaveName ? c.ink : c.hair }]}><Text style={[s.itemText, { color: canSaveName ? c.white : c.faint }]}>{savingName ? t.saving : t.save}</Text></Press>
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
  mainContent: { flexGrow: 1, paddingBottom: 24 },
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
  listTight: { marginTop: 0 },
  value: { fontSize: 16, color: c.sub, fontVariant: ['tabular-nums'] },
  note: { marginTop: 8, marginHorizontal: 16, fontSize: 12, lineHeight: 16, color: c.sub },
  item: { height: 54, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  itemBorder: { borderTopWidth: 1, borderTopColor: c.hair },
  itemText: { fontSize: 16, color: c.text },
  navBar: { height: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  back: { minHeight: 44, paddingHorizontal: 4, flexDirection: 'row', alignItems: 'center', gap: 2 },
  backText: { fontSize: 17, color: c.text },
  navTitle: { fontSize: 17, fontWeight: '600', color: c.text },
  section: { marginTop: 18, marginHorizontal: 16, marginBottom: 8, fontSize: 13, color: c.sub },
  fontsIntro: { marginTop: 18, marginBottom: 4, fontSize: 14, lineHeight: 20 },
  fontCard: { paddingVertical: 16, paddingHorizontal: 18 },
  fontName: { fontSize: 16, fontWeight: '600', color: c.text },
  fontBody: { marginTop: 4, fontSize: 14, lineHeight: 20, color: c.sub },
  fontDivider: { marginVertical: 14, height: 1, backgroundColor: c.hair },
  lang: { height: 46, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});
