import React from 'react';
import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';

// .pw-press: scale(.97) while pressed
export function Press({ style, pressScale = true, ...rest }: Omit<PressableProps, 'style'> & { style?: StyleProp<ViewStyle>; pressScale?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      {...rest}
      style={({ pressed }) => [style, pressScale && pressed && !rest.disabled ? { transform: [{ scale: 0.97 }] } : null]}
    />
  );
}
