import React, { useState } from 'react';
import { StyleSheet, Text, View, Switch, Pressable, Platform, ScrollView } from 'react-native';
import * as Haptics from 'expo-haptics';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function SettingsScreen() {
  const [hapticsEnabled, setHapticsEnabled] = useState(true);
  const [precisionMode, setPrecisionMode] = useState(false);

  const toggleHaptics = (val: boolean) => {
    setHapticsEnabled(val);
    if (val && Platform.OS !== 'web') {
      try {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } catch (e) {}
    }
  };

  const togglePrecision = (val: boolean) => {
    setPrecisionMode(val);
    if (Platform.OS !== 'web') {
      try {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      } catch (e) {}
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer} style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      {/* Preferences Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        
        <View style={styles.row}>
          <View style={styles.rowLeft}>
            <View style={[styles.iconWrapper, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
              <IconSymbol size={20} name="chevron.right" color="#38bdf8" />
            </View>
            <View>
              <Text style={styles.rowLabel}>Haptic Feedback</Text>
              <Text style={styles.rowSublabel}>Vibrate on keypress</Text>
            </View>
          </View>
          <Switch
            value={hapticsEnabled}
            onValueChange={toggleHaptics}
            trackColor={{ false: '#334155', true: '#0284c7' }}
            thumbColor={hapticsEnabled ? '#38bdf8' : '#94a3b8'}
          />
        </View>

        <View style={styles.row}>
          <View style={styles.rowLeft}>
            <View style={[styles.iconWrapper, { backgroundColor: 'rgba(234, 179, 8, 0.15)' }]}>
              <IconSymbol size={20} name="chevron.right" color="#eab308" />
            </View>
            <View>
              <Text style={styles.rowLabel}>High Precision</Text>
              <Text style={styles.rowSublabel}>Show up to 14 decimals</Text>
            </View>
          </View>
          <Switch
            value={precisionMode}
            onValueChange={togglePrecision}
            trackColor={{ false: '#334155', true: '#d97706' }}
            thumbColor={precisionMode ? '#fbbf24' : '#94a3b8'}
          />
        </View>
      </View>

      {/* Guide Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Scientific Guide</Text>
        
        <View style={styles.guideItem}>
          <Text style={styles.guideKey}>sin, cos, tan</Text>
          <Text style={styles.guideValue}>Trigonometric functions. Radian calculations by default. Use DEG button to convert.</Text>
        </View>

        <View style={styles.guideItem}>
          <Text style={styles.guideKey}>log vs ln</Text>
          <Text style={styles.guideValue}>log computes base 10 logarithm. ln computes natural (base e) logarithm.</Text>
        </View>

        <View style={styles.guideItem}>
          <Text style={styles.guideKey}>^ (Power)</Text>
          <Text style={styles.guideValue}>Raise x to the power of y (e.g. 2 ^ 3 = 8).</Text>
        </View>
      </View>

      {/* About Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <View style={styles.aboutCard}>
          <Text style={styles.aboutTitle}>Premium Calculator</Text>
          <Text style={styles.aboutVersion}>Version 1.0.0 (SDK 54)</Text>
          <Text style={styles.aboutDesc}>
            Built with modern React Native and Expo. Showcases state-of-the-art UI elements, custom tactile responses, haptic engines, and a sandboxed parsing engine.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  scrollContainer: {
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingHorizontal: 20,
    paddingBottom: 100, // Safe margin for floating navigation tabbar
  },
  title: {
    fontSize: 34,
    fontWeight: '800',
    color: '#f8fafc',
    marginBottom: 24,
  },
  section: {
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: 12,
    paddingLeft: 4,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(30, 41, 59, 0.45)',
    borderRadius: 20,
    padding: 16,
    marginBottom: 10,
    borderCurve: 'continuous',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  iconWrapper: {
    width: 38,
    height: 38,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rowLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f8fafc',
  },
  rowSublabel: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  guideItem: {
    backgroundColor: 'rgba(30, 41, 59, 0.45)',
    borderRadius: 20,
    padding: 16,
    marginBottom: 10,
    borderCurve: 'continuous',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  guideKey: {
    fontSize: 16,
    fontWeight: '700',
    color: '#cbd5e1',
    marginBottom: 4,
  },
  guideValue: {
    fontSize: 13,
    color: '#64748b',
    lineHeight: 18,
  },
  aboutCard: {
    backgroundColor: 'rgba(30, 41, 59, 0.25)',
    borderRadius: 20,
    padding: 20,
    borderCurve: 'continuous',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.03)',
    alignItems: 'center',
  },
  aboutTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#38bdf8',
    marginBottom: 4,
  },
  aboutVersion: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 12,
  },
  aboutDesc: {
    fontSize: 13,
    color: '#94a3b8',
    textAlign: 'center',
    lineHeight: 18,
  },
});
