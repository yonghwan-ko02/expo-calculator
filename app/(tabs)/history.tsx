import React from 'react';
import { StyleSheet, Text, View, FlatList, Pressable, Platform, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import * as Clipboard from 'expo-clipboard';
import * as Haptics from 'expo-haptics';
import { useHistory } from '@/hooks/use-calculator-history';

export default function HistoryScreen() {
  const { history, deleteHistoryItem, clearHistory, setSelectedEquation } = useHistory();
  const router = useRouter();

  const handleCopy = async (text: string) => {
    await Clipboard.setStringAsync(text);
    if (Platform.OS !== 'web') {
      try {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } catch (e) {}
    }
  };

  const handleRestore = (equation: string) => {
    if (Platform.OS !== 'web') {
      try {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      } catch (e) {}
    }
    setSelectedEquation(equation);
    router.replace('/');
  };

  const confirmClear = () => {
    if (Platform.OS !== 'web') {
      try {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      } catch (e) {}
    }
    if (Platform.OS === 'web') {
      clearHistory();
    } else {
      Alert.alert(
        'Clear History',
        'Are you sure you want to clear all calculation history?',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Clear All', style: 'destructive', onPress: clearHistory },
        ]
      );
    }
  };

  const renderHistoryItem = ({ item }: { item: typeof history[0] }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.timestamp}>{item.timestamp}</Text>
        <Pressable
          onPress={() => deleteHistoryItem(item.id)}
          style={({ pressed }) => [styles.deleteBtn, pressed && styles.actionPressed]}
        >
          <Text style={styles.deleteText}>✕</Text>
        </Pressable>
      </View>
      
      <Text style={styles.equation} selectable>{item.equation}</Text>
      <Text style={styles.result} selectable>= {item.result}</Text>

      <View style={styles.actionRow}>
        <Pressable
          onPress={() => handleRestore(item.equation)}
          style={({ pressed }) => [styles.btn, styles.restoreBtn, pressed && styles.btnPressed]}
        >
          <Text style={styles.restoreBtnText}>Restore</Text>
        </Pressable>

        <Pressable
          onPress={() => handleCopy(item.result)}
          style={({ pressed }) => [styles.btn, styles.copyBtn, pressed && styles.btnPressed]}
        >
          <Text style={styles.copyBtnText}>Copy Result</Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>History</Text>
        {history.length > 0 && (
          <Pressable
            onPress={confirmClear}
            style={({ pressed }) => [styles.clearBtn, pressed && styles.actionPressed]}
          >
            <Text style={styles.clearBtnText}>Clear All</Text>
          </Pressable>
        )}
      </View>

      {history.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🧮</Text>
          <Text style={styles.emptyText}>No calculations yet</Text>
          <Text style={styles.emptySubtext}>Your calculations will appear here</Text>
        </View>
      ) : (
        <FlatList
          data={history}
          keyExtractor={(item) => item.id}
          renderItem={renderHistoryItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingHorizontal: 20,
    paddingBottom: 90,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 34,
    fontWeight: '800',
    color: '#f8fafc',
  },
  clearBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.2)',
  },
  clearBtnText: {
    color: '#ef4444',
    fontWeight: '600',
    fontSize: 14,
  },
  actionPressed: {
    opacity: 0.7,
  },
  listContent: {
    paddingBottom: 30,
  },
  card: {
    backgroundColor: 'rgba(30, 41, 59, 0.45)',
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
    borderCurve: 'continuous',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  timestamp: {
    fontSize: 12,
    color: '#64748b',
    fontWeight: '500',
  },
  deleteBtn: {
    padding: 6,
    borderRadius: 10,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
  },
  deleteText: {
    color: '#f87171',
    fontSize: 12,
    fontWeight: '700',
  },
  equation: {
    fontSize: 18,
    color: '#94a3b8',
    marginBottom: 6,
    fontWeight: '500',
    fontVariant: ['tabular-nums'],
  },
  result: {
    fontSize: 26,
    color: '#38bdf8',
    fontWeight: '700',
    marginBottom: 16,
    fontVariant: ['tabular-nums'],
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
  },
  btn: {
    flex: 1,
    height: 38,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderCurve: 'continuous',
  },
  btnPressed: {
    transform: [{ scale: 0.97 }],
    opacity: 0.9,
  },
  restoreBtn: {
    backgroundColor: 'rgba(56, 189, 248, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.25)',
  },
  restoreBtnText: {
    color: '#38bdf8',
    fontWeight: '600',
    fontSize: 14,
  },
  copyBtn: {
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  copyBtnText: {
    color: '#cbd5e1',
    fontWeight: '600',
    fontSize: 14,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 80,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#94a3b8',
    marginBottom: 6,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
  },
});
