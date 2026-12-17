import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as Notifications from 'expo-notifications';
import { c, ease, easeOut, T_FADE, T_MOVE } from './src/theme';
import { useJournal } from './src/useJournal';
import { TodayScreen } from './src/screens/TodayScreen';
import { DiaryScreen } from './src/screens/DiaryScreen';
import { MeScreen } from './src/screens/MeScreen';
import { QuestionSheet, type SheetState } from './src/screens/QuestionSheet';
import { TabBar, TAB_BAR_HEIGHT, type Tab } from './src/screens/TabBar';
import { ReminderPrompt } from './src/screens/ReminderPrompt';
import { REMINDER_KIND, requestNotificationPermission } from './src/reminders';

// While Beep is open the user is already here: keep reminders in Notification Center, no banner or sound.
Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldShowBanner: false, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }),
});

// Beep: 5-Year Journal — implementation of the Claude Design prototype (App.dc.html).
function Pane({ visible, bottom, children }: { visible: boolean; bottom: number; children: React.ReactNode }) {
  const v = useRef(new Animated.Value(visible ? 1 : 0)).current;
  useEffect(() => {
    Animated.parallel([
      Animated.timing(v, { toValue: visible ? 1 : 0, duration: T_FADE, easing: ease, useNativeDriver: true }),
    ]).start();
  }, [visible, v]);
  const move = useRef(new Animated.Value(visible ? 0 : 12)).current;
  useEffect(() => {
    Animated.timing(move, { toValue: visible ? 0 : 12, duration: T_MOVE, easing: easeOut, useNativeDriver: true }).start();
  }, [visible, move]);
  return (
    <Animated.View
      pointerEvents={visible ? 'auto' : 'none'}
      importantForAccessibility={visible ? 'auto' : 'no-hide-descendants'}
      accessibilityElementsHidden={!visible}
      style={[StyleSheet.absoluteFill, { bottom, opacity: v, transform: [{ translateY: move }] }]}
    >
      {children}
    </Animated.View>
  );
}

function Beep() {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const journal = useJournal();
  const [tab, setTab] = useState<Tab>('today');
  const [todayHeaderBottom, setTodayHeaderBottom] = useState(0);
  const [sheet, setSheetState] = useState<SheetState>({ open: false, editing: null, draft: '' });
  const setSheet = useCallback((next: Partial<SheetState>) => setSheetState(prev => ({ ...prev, ...next })), []);

  const top = insets.top + 7; // 54 on a 47pt status bar, as in the prototype
  const barBottom = insets.bottom;
  const contentBottom = TAB_BAR_HEIGHT + barBottom;
  const sheetHeight = Math.max(0, height - Math.max(top, todayHeaderBottom) - 12);
  const sheetBottom = Math.max(16, insets.bottom - 6);

  const openQA = () => setSheet({ open: true });

  // Ask about reminders once, right after the first answer is saved (after the "saved" state settles).
  const [promptOpen, setPromptOpen] = useState(false);
  const onAnswerSaved = () => {
    if (!journal.reminders.prompted) setTimeout(() => setPromptOpen(true), 650);
  };
  const acceptReminders = async () => {
    setPromptOpen(false);
    const granted = await requestNotificationPermission().catch(() => false);
    journal.setReminders({ prompted: true, enabled: granted });
  };
  const declineReminders = () => {
    setPromptOpen(false);
    journal.setReminders({ prompted: true });
  };

  // Tapping a reminder opens today's question (also when the tap launched the app).
  const response = Notifications.useLastNotificationResponse();
  useEffect(() => {
    if (!journal.ready || !response) return;
    if (response.actionIdentifier !== Notifications.DEFAULT_ACTION_IDENTIFIER) return;
    if (response.notification.request.content.data?.kind !== REMINDER_KIND) return;
    setTab('today');
    setSheet({ open: true });
    Notifications.clearLastNotificationResponse();
  }, [response, journal.ready, setSheet]);

  if (!journal.ready) return <View style={s.root}><StatusBar style="dark" /></View>;

  return (
    <View style={s.root}>
      <StatusBar style="dark" />
      <Pane visible={tab === 'today'} bottom={contentBottom}><TodayScreen journal={journal} top={top} openQA={openQA} onHeaderLayout={setTodayHeaderBottom} /></Pane>
      <Pane visible={tab === 'diary'} bottom={contentBottom}><DiaryScreen journal={journal} top={top} active={tab === 'diary'} /></Pane>
      <Pane visible={tab === 'me'} bottom={contentBottom}><MeScreen journal={journal} top={top} /></Pane>
      <TabBar tab={tab} bottom={barBottom} labels={journal.t.tabs} select={next => { setTab(next); setSheet({ open: false }); }} />
      <QuestionSheet journal={journal} state={sheet} setState={setSheet} height={sheetHeight} bottom={sheetBottom} onSaved={onAnswerSaved} />
      <ReminderPrompt journal={journal} visible={promptOpen} onAccept={acceptReminders} onDecline={declineReminders} />
    </View>
  );
}

export default function App() {
  return <SafeAreaProvider><Beep /></SafeAreaProvider>;
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: c.bg },
});
