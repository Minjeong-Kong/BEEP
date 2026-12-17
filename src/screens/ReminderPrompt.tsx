import React from 'react';
import { Modal, StyleSheet, Text, View } from 'react-native';
import { Press } from '../ui';
import { BellIcon } from '../svg/Icons';
import { c, cardShadow } from '../theme';
import { timeLabel } from '../i18n';
import type { Journal } from '../useJournal';

/** Shown once, right after the first answer is saved: "Want a nudge tomorrow too?" */
export function ReminderPrompt({ journal, visible, onAccept, onDecline }: {
  journal: Journal;
  visible: boolean;
  onAccept: () => void;
  onDecline: () => void;
}) {
  const { t, locale, reminders: { lunch, evening } } = journal;
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onDecline}>
      <View style={s.overlay}>
        <View accessibilityViewIsModal style={[s.card]}>
          <View style={s.badge}><BellIcon /></View>
          <Text accessibilityRole="header" style={s.title}>{t.promptTitle}</Text>
          <Text style={s.body}>{t.promptBody(timeLabel(locale, lunch.hour, lunch.minute), timeLabel(locale, evening.hour, evening.minute))}</Text>
          <Press onPress={onAccept} style={s.yes}><Text style={s.yesText}>{t.promptYes}</Text></Press>
          <Press pressScale={false} onPress={onDecline} style={s.no}><Text style={s.noText}>{t.promptNo}</Text></Press>
          <Text style={s.later}>{t.promptLater}</Text>
        </View>
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: 'rgba(20,20,30,0.32)' },
  card: { width: '100%', maxWidth: 340, paddingTop: 28, paddingBottom: 18, paddingHorizontal: 22, borderRadius: 28, backgroundColor: c.card, alignItems: 'center', ...cardShadow },
  badge: { width: 56, height: 56, borderRadius: 28, backgroundColor: c.ink, alignItems: 'center', justifyContent: 'center' },
  title: { marginTop: 16, fontSize: 21, lineHeight: 27, fontWeight: '700', color: c.text, textAlign: 'center' },
  body: { marginTop: 8, fontSize: 15, lineHeight: 22, color: c.sub, textAlign: 'center' },
  yes: { marginTop: 22, alignSelf: 'stretch', minHeight: 50, borderRadius: 25, backgroundColor: c.ink, alignItems: 'center', justifyContent: 'center' },
  yesText: { fontSize: 16, fontWeight: '700', color: c.white },
  no: { marginTop: 6, alignSelf: 'stretch', minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  noText: { fontSize: 15, fontWeight: '600', color: c.sub },
  later: { marginTop: 2, fontSize: 12, lineHeight: 16, color: c.muted, textAlign: 'center' },
});
