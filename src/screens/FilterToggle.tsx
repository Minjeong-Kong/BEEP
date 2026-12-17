import React, { useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, View, type LayoutRectangle } from 'react-native';
import { Press } from '../ui';
import { BookmarkIcon } from '../svg/Icons';
import { c, shadow } from '../theme';

type Filter = 'all' | 'bookmarked';

/** [All | bookmark] segmented control whose dark pill slides between the two options. */
export function FilterToggle({ value, onChange, labels }: {
  value: Filter;
  onChange: (next: Filter) => void;
  labels: { group: string; all: string; bookmarked: string };
}) {
  const on = useRef(new Animated.Value(value === 'bookmarked' ? 1 : 0)).current;
  const [boxes, setBoxes] = useState<[LayoutRectangle | null, LayoutRectangle | null]>([null, null]);

  useEffect(() => {
    // Layout props (left/width) and text colour can't run on the native driver; the control is tiny.
    Animated.spring(on, { toValue: value === 'bookmarked' ? 1 : 0, speed: 18, bounciness: 5, useNativeDriver: false }).start();
  }, [value, on]);

  const measure = (i: 0 | 1) => (e: { nativeEvent: { layout: LayoutRectangle } }) => {
    const box = e.nativeEvent.layout;
    setBoxes(prev => (i === 0 ? [box, prev[1]] : [prev[0], box]));
  };

  const [a, b] = boxes;
  return (
    <View style={s.segment} accessibilityRole="radiogroup" accessibilityLabel={labels.group}>
      {a && b && (
        <Animated.View
          pointerEvents="none"
          style={[s.pill, {
            left: on.interpolate({ inputRange: [0, 1], outputRange: [a.x, b.x] }),
            width: on.interpolate({ inputRange: [0, 1], outputRange: [a.width, b.width] }),
          }]}
        />
      )}
      <Press
        pressScale={false}
        accessibilityRole="radio"
        accessibilityState={{ checked: value === 'all' }}
        onLayout={measure(0)}
        onPress={() => onChange('all')}
        style={s.btn}
      >
        <Animated.Text style={[s.text, { color: on.interpolate({ inputRange: [0, 1], outputRange: [c.white, c.sub] }) }]}>
          {labels.all}
        </Animated.Text>
      </Press>
      <Press
        pressScale={false}
        accessibilityRole="radio"
        accessibilityLabel={labels.bookmarked}
        accessibilityState={{ checked: value === 'bookmarked' }}
        onLayout={measure(1)}
        onPress={() => onChange('bookmarked')}
        style={s.btn}
      >
        {/* Outline (off) and filled (on) icons cross-fade as the pill arrives. */}
        <Animated.View style={{ opacity: on.interpolate({ inputRange: [0, 1], outputRange: [1, 0] }) }}>
          <BookmarkIcon size={16} filled={false} color={c.sub} />
        </Animated.View>
        <Animated.View style={[StyleSheet.absoluteFill, s.center, { opacity: on }]}>
          <BookmarkIcon size={16} filled color={c.white} />
        </Animated.View>
      </Press>
    </View>
  );
}

const s = StyleSheet.create({
  segment: { padding: 3, borderRadius: 19, backgroundColor: c.white, flexDirection: 'row', ...shadow(c.ink, 0.08, 2, 1, 1) },
  pill: { position: 'absolute', top: 3, bottom: 3, borderRadius: 15, backgroundColor: c.ink },
  btn: { height: 30, minWidth: 44, paddingHorizontal: 12, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  center: { alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 14, fontWeight: '600' },
});
