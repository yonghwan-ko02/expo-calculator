import React from 'react';
import { Pressable, StyleSheet, Text, View, Platform } from 'react-native';
import * as Haptics from 'expo-haptics';

interface CalculatorButtonProps {
  text: string;
  onPress: () => void;
  type?: 'number' | 'operator' | 'function' | 'scientific' | 'action';
  isDouble?: boolean;
}

export function CalculatorButton({ text, onPress, type = 'number', isDouble = false }: CalculatorButtonProps) {
  const triggerHaptic = () => {
    try {
      if (Platform.OS !== 'web') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
    } catch (e) {
      // Fail-safe for environments without haptics
    }
  };

  const handlePress = () => {
    triggerHaptic();
    onPress();
  };

  // Determine styles based on button type
  const getButtonStyles = (pressed: boolean) => {
    const baseStyle = [styles.button];

    if (isDouble) {
      baseStyle.push(styles.doubleButton);
    }

    // Type styling
    switch (type) {
      case 'operator':
        baseStyle.push(pressed ? styles.operatorPressed : styles.operator);
        break;
      case 'function':
        baseStyle.push(pressed ? styles.functionPressed : styles.function);
        break;
      case 'scientific':
        baseStyle.push(pressed ? styles.scientificPressed : styles.scientific);
        break;
      case 'action':
        baseStyle.push(pressed ? styles.actionPressed : styles.action);
        break;
      case 'number':
      default:
        baseStyle.push(pressed ? styles.numberPressed : styles.number);
        break;
    }

    // Interactive tactile scale animation
    if (pressed) {
      baseStyle.push(styles.pressedScale);
    }

    return baseStyle;
  };

  const getTextStyle = () => {
    switch (type) {
      case 'operator':
        return styles.operatorText;
      case 'function':
        return styles.functionText;
      case 'scientific':
        return styles.scientificText;
      case 'action':
        return styles.actionText;
      case 'number':
      default:
        return styles.numberText;
    }
  };

  return (
    <Pressable onPress={handlePress} style={({ pressed }) => getButtonStyles(pressed)}>
      <Text style={getTextStyle()}>{text}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 72,
    flex: 1,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 6,
    // Premium soft continuous curves
    borderCurve: 'continuous',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.03)',
  },
  doubleButton: {
    flex: 2.1,
    alignItems: 'flex-start',
    paddingLeft: 30,
  },
  pressedScale: {
    transform: [{ scale: 0.93 }],
    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
  },
  
  // Standard Numbers (Sleek Dark Slate)
  number: {
    backgroundColor: 'rgba(30, 41, 59, 0.45)',
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  numberPressed: {
    backgroundColor: 'rgba(30, 41, 59, 0.65)',
  },
  numberText: {
    color: '#f8fafc',
    fontSize: 28,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },

  // Primary Operators (+, -, *, /) (Radiant Coral/Orange)
  operator: {
    backgroundColor: 'rgba(249, 115, 22, 0.85)',
    borderColor: 'rgba(251, 146, 60, 0.2)',
  },
  operatorPressed: {
    backgroundColor: 'rgba(249, 115, 22, 1)',
  },
  operatorText: {
    color: '#ffffff',
    fontSize: 30,
    fontWeight: '700',
  },

  // Clear, Backspace, Percentage (Sleek Muted Slate)
  function: {
    backgroundColor: 'rgba(71, 85, 105, 0.4)',
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  functionPressed: {
    backgroundColor: 'rgba(71, 85, 105, 0.6)',
  },
  functionText: {
    color: '#cbd5e1',
    fontSize: 24,
    fontWeight: '600',
  },

  // Scientific Keys (sin, cos, tan, pi, etc.) (Neon Indigo Gloss)
  scientific: {
    backgroundColor: 'rgba(79, 70, 229, 0.2)',
    borderColor: 'rgba(129, 140, 248, 0.15)',
    height: 52, // Slightly more compact for grid fits
    borderRadius: 18,
  },
  scientificPressed: {
    backgroundColor: 'rgba(79, 70, 229, 0.35)',
  },
  scientificText: {
    color: '#a5b4fc',
    fontSize: 16,
    fontWeight: '600',
  },

  // Equal Sign (=) (Radiant Glowing Neon Cyan)
  action: {
    backgroundColor: 'rgba(6, 182, 212, 0.85)',
    borderColor: 'rgba(34, 211, 238, 0.2)',
  },
  actionPressed: {
    backgroundColor: 'rgba(6, 182, 212, 1)',
  },
  actionText: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: '700',
  },
});
