import React, { useEffect, useRef, useState } from 'react';
import { Animated, Modal, Pressable, StyleSheet, Text, View, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Press } from '../ui';
import { c, easeOut } from '../theme';

const ITEM_H = 44;
const VISIBLE = 5; // rows shown; the middle one is the selection
const PAD = ITEM_H * Math.floor(VISIBLE / 2);

export type WheelColumnSpec = {
  items: readonly string[];
  value: number;   // index selected when the sheet opens
  marked?: number; // index shown with a small dot (e.g. this month)
  flex?: number;   // relative width when there are several columns
};

/** One drum of the wheel. Mounted fresh each time the sheet opens, so it starts at `value`. */
function WheelColumn({ items, value, marked, flex = 1, onChange }: WheelColumnSpec & { onChange: (index: number) => void }) {
  const scrollY = useRef(new Animated.Value(value * ITEM_H)).current;
  const wheel = useRef<React.ComponentRef<typeof Animated.ScrollView>>(null);
  const [selected, setSelected] = useState(value);

  const choose = (i: number) => { setSelected(i); onChange(i); };
  const settle = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    choose(Math.min(items.length - 1, Math.max(0, Math.round(e.nativeEvent.contentOffset.y / ITEM_H))));
  };

  return (
    <Animated.ScrollView
      ref={wheel}
      style={{ flex, height: ITEM_H * VISIBLE }}
      contentContainerStyle={{ paddingVertical: PAD }}
      contentOffset={{ x: 0, y: value * ITEM_H }}
      onLayout={() => wheel.current?.scrollTo({ y: value * ITEM_H, animated: false })}
      showsVerticalScrollIndicator={false}
      snapToInterval={ITEM_H}
      decelerationRate="fast"
      scrollEventThrottle={16}
      onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: true })}
      onMomentumScrollEnd={settle}
      onScrollEndDrag={settle}
    >
      {items.map((label, i) => {
        // Rows fade, shrink and tilt away from the centre, like a physical drum.
        const at = i * ITEM_H;
        const range = [at - 2 * ITEM_H, at - ITEM_H, at, at + ITEM_H, at + 2 * ITEM_H];
        return (
          <Pressable
            key={`${i}-${label}`}
            accessibilityRole="button"
            accessibilityLabel={label}
            accessibilityState={{ selected: i === selected }}
            onPress={() => { choose(i); wheel.current?.scrollTo({ y: i * ITEM_H, animated: true }); }}
          >
            <Animated.View style={[s.item, {
              opacity: scrollY.interpolate({ inputRange: range, outputRange: [0.2, 0.45, 1, 0.45, 0.2], extrapolate: 'clamp' }),
              transform: [
                { perspective: 600 },
                { rotateX: scrollY.interpolate({ inputRange: range, outputRange: ['-55deg', '-28deg', '0deg', '28deg', '55deg'], extrapolate: 'clamp' }) },
                { scale: scrollY.interpolate({ inputRange: range, outputRange: [0.86, 0.93, 1, 0.93, 0.86], extrapolate: 'clamp' }) },
              ],
            }]}>
              <Text style={s.itemText}>{label}</Text>
              {i === marked && <View style={s.dot} />}
            </Animated.View>
          </Pressable>
        );
      })}
    </Animated.ScrollView>
  );
}

/** Bottom sheet with one or more iOS-style wheels. The choice is applied with Done. */
export function WheelSheet({ visible, title, doneLabel, closeLabel, columns, onClose, onDone }: {
  visible: boolean;
  title: string;
  doneLabel: string;
  closeLabel: string;
  columns: WheelColumnSpec[];
  onClose: () => void;
  onDone: (indexes: number[]) => void;
}) {
  const { bottom } = useSafeAreaInsets();
  const [mounted, setMounted] = useState(visible);
  const open = useRef(new Animated.Value(0)).current;
  const draft = useRef<number[]>(columns.map(col => col.value));

  useEffect(() => {
    if (visible) {
      draft.current = columns.map(col => col.value);
      setMounted(true);
      Animated.timing(open, { toValue: 1, duration: 320, easing: easeOut, useNativeDriver: true }).start();
    } else if (mounted) {
      Animated.timing(open, { toValue: 0, duration: 220, easing: easeOut, useNativeDriver: true }).start(() => setMounted(false));
    }
  }, [visible]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Modal visible={mounted} transparent animationType="none" onRequestClose={onClose} statusBarTranslucent>
      <Animated.View style={[StyleSheet.absoluteFill, s.backdrop, { opacity: open }]}>
        <Pressable accessibilityLabel={closeLabel} onPress={onClose} style={StyleSheet.absoluteFill} />
      </Animated.View>
      <Animated.View
        accessibilityViewIsModal
        style={[s.sheet, {
          paddingBottom: bottom + 12,
          transform: [{ translateY: open.interpolate({ inputRange: [0, 1], outputRange: [420, 0] }) }],
        }]}
      >
        <View style={s.grabber} />
        <View style={s.head}>
          <Text accessibilityRole="header" style={s.title}>{title}</Text>
          <Press hitSlop={10} onPress={() => onDone([...draft.current])} style={s.done}>
            <Text style={s.doneText}>{doneLabel}</Text>
          </Press>
        </View>

        <View style={s.wheelWrap}>
          <View pointerEvents="none" style={s.band} />
          <View style={s.columns}>
            {columns.map((col, ci) => (
              <WheelColumn key={ci} {...col} onChange={i => { draft.current[ci] = i; }} />
            ))}
          </View>
        </View>
      </Animated.View>
    </Modal>
  );
}

const s = StyleSheet.create({
  backdrop: { backgroundColor: 'rgba(20,20,30,0.32)' },
  sheet: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingTop: 8, paddingHorizontal: 20, borderTopLeftRadius: 28, borderTopRightRadius: 28, backgroundColor: c.card },
  grabber: { alignSelf: 'center', width: 36, height: 5, borderRadius: 3, backgroundColor: c.grabber },
  head: { marginTop: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontSize: 17, fontWeight: '700', color: c.text },
  done: { paddingVertical: 4 },
  doneText: { fontSize: 17, fontWeight: '600', color: c.ink },
  wheelWrap: { marginTop: 12, marginBottom: 4 },
  band: { position: 'absolute', left: 0, right: 0, top: PAD, height: ITEM_H, borderRadius: 12, backgroundColor: c.bg },
  columns: { flexDirection: 'row' },
  item: { height: ITEM_H, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  itemText: { fontSize: 21, fontWeight: '600', color: c.text, fontVariant: ['tabular-nums'] },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: c.ink },
});
