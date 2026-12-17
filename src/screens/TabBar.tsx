import React, { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, Pressable, StyleSheet, View } from 'react-native';
import { DiaryIcon, HomeIcon, MeIcon } from '../svg/Icons';
import { c } from '../theme';

export type Tab = 'today' | 'diary' | 'me';
export const TAB_BAR_HEIGHT = 48; // The bottom safe-area inset is added separately.

const TABS: { key: Tab; Icon: typeof HomeIcon }[] = [
  { key: 'today', Icon: HomeIcon },
  { key: 'diary', Icon: DiaryIcon },
  { key: 'me', Icon: MeIcon },
];

function TabButton({ item, label, active, select, reducedMotion }: {
  item: typeof TABS[number];
  label: string;
  active: boolean;
  select: (tab: Tab) => void;
  reducedMotion: boolean;
}) {
  const { key, Icon } = item;
  const [pop] = useState(() => new Animated.Value(0));
  const [pressCount, setPressCount] = useState(0);

  useEffect(() => {
    pop.setValue(0);
    if (!active || reducedMotion) return;
    const animation = Animated.sequence([
      Animated.timing(pop, { toValue: 1, duration: 130, useNativeDriver: true }),
      Animated.spring(pop, { toValue: 0, friction: 5, tension: 180, useNativeDriver: true }),
    ]);
    animation.start();
    return () => animation.stop();
  }, [active, reducedMotion, pop, pressCount]);

  const onPress = () => {
    if (active && !reducedMotion) setPressCount(count => count + 1);
    select(key);
  };

  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={({ pressed }) => [s.tab, pressed && { opacity: 0.65 }]}
    >
      <Animated.View aria-hidden style={{ transform: [
        { translateY: pop.interpolate({ inputRange: [0, 1], outputRange: [0, -4] }) },
        { scale: pop.interpolate({ inputRange: [0, 1], outputRange: [1, 1.16] }) },
        { rotate: pop.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '-8deg'] }) },
      ] }}>
        <Icon filled={active} color={active ? c.white : 'rgba(255,255,255,0.55)'} />
      </Animated.View>
    </Pressable>
  );
}

export function TabBar({ tab, select, bottom, labels }: { tab: Tab; select: (tab: Tab) => void; bottom: number; labels: Record<Tab, string> }) {
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    let mounted = true;
    void AccessibilityInfo.isReduceMotionEnabled().then(value => {
      if (mounted) setReducedMotion(value);
    });
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReducedMotion);
    return () => {
      mounted = false;
      subscription.remove();
    };
  }, []);

  return (
    <View accessibilityRole="tablist" style={[s.bar, { height: TAB_BAR_HEIGHT + bottom, paddingTop: bottom / 2, paddingBottom: bottom / 2 }]}>
      {TABS.map(item => (
        <TabButton key={item.key} item={item} label={labels[item.key]} active={item.key === tab} select={select} reducedMotion={reducedMotion} />
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  bar: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: 12, backgroundColor: c.ink, flexDirection: 'row' },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
