import React, { useEffect } from 'react';
import { StyleSheet, Text, View, Platform, ScrollView, Pressable } from 'react-native';
import { useCalculator } from '@/hooks/use-calculator';
import { useHistory } from '@/hooks/use-calculator-history';
import { CalculatorButton } from '@/components/calculator-button';

export default function CalculatorScreen() {
  const {
    expression,
    result,
    isRadians,
    isScientific,
    setIsRadians,
    setIsScientific,
    handlePress,
    loadFromHistory,
  } = useCalculator();

  const { selectedEquation, setSelectedEquation } = useHistory();

  // Load equation if redirected from History tape
  useEffect(() => {
    if (selectedEquation) {
      loadFromHistory(selectedEquation);
      setSelectedEquation(null); // Reset
    }
  }, [selectedEquation]);

  // Handle auto-resizing text based on length to prevent layout breaks
  const getDisplayFontSize = (text: string) => {
    if (text.length > 15) return 28;
    if (text.length > 10) return 36;
    if (text.length > 8) return 44;
    return 56;
  };

  const getFormulaFontSize = (text: string) => {
    if (text.length > 25) return 16;
    if (text.length > 15) return 20;
    return 24;
  };

  return (
    <View style={styles.container}>
      {/* Dynamic Display Screen */}
      <View style={styles.displayContainer}>
        {/* Expression Tape */}
        <ScrollView 
          contentContainerStyle={styles.expressionScroll} 
          showsVerticalScrollIndicator={false}
          ref={(ref) => ref?.scrollToEnd({ animated: true })}
        >
          <Text style={[styles.expressionText, { fontSize: getFormulaFontSize(expression) }]} selectable>
            {expression || ' '}
          </Text>
        </ScrollView>

        {/* Real-time Calculation / Final Result */}
        <Text style={[styles.resultText, { fontSize: getDisplayFontSize(result || '0') }]} selectable>
          {result || '0'}
        </Text>
      </View>

      {/* Control Panel (RAD/DEG Toggle & SCI Drawer trigger) */}
      <View style={styles.controlsRow}>
        <Pressable 
          onPress={() => setIsRadians(!isRadians)} 
          style={({ pressed }) => [
            styles.toggleBtn, 
            pressed && styles.btnPressed
          ]}
        >
          <Text style={styles.toggleText}>{isRadians ? 'RAD' : 'DEG'}</Text>
        </Pressable>

        <Pressable 
          onPress={() => setIsScientific(!isScientific)} 
          style={({ pressed }) => [
            styles.toggleBtn, 
            styles.sciToggle,
            isScientific && styles.sciActive,
            pressed && styles.btnPressed
          ]}
        >
          <Text style={[styles.toggleText, isScientific && styles.sciActiveText]}>
            {isScientific ? 'Basic Mode' : 'Scientific'}
          </Text>
        </Pressable>
      </View>

      {/* Calculator Keypad */}
      <View style={styles.keypadContainer}>
        {/* Scientific Sub-Keypad (Translucent Slide-down Panel) */}
        {isScientific && (
          <View style={styles.scientificGrid}>
            <View style={styles.row}>
              <CalculatorButton text="sin" type="scientific" onPress={() => handlePress('sin(')} />
              <CalculatorButton text="cos" type="scientific" onPress={() => handlePress('cos(')} />
              <CalculatorButton text="tan" type="scientific" onPress={() => handlePress('tan(')} />
              <CalculatorButton text="^" type="scientific" onPress={() => handlePress('^')} />
            </View>
            <View style={styles.row}>
              <CalculatorButton text="log" type="scientific" onPress={() => handlePress('log(')} />
              <CalculatorButton text="ln" type="scientific" onPress={() => handlePress('ln(')} />
              <CalculatorButton text="√" type="scientific" onPress={() => handlePress('√(')} />
              <CalculatorButton text="π" type="scientific" onPress={() => handlePress('π')} />
            </View>
            <View style={styles.row}>
              <CalculatorButton text="e" type="scientific" onPress={() => handlePress('e')} />
              <CalculatorButton text="(" type="scientific" onPress={() => handlePress('(')} />
              <CalculatorButton text=")" type="scientific" onPress={() => handlePress(')')} />
              <CalculatorButton text="x!" type="scientific" onPress={() => handlePress('!')} />
            </View>
          </View>
        )}

        {/* Basic Keypad Grid */}
        <View style={styles.row}>
          <CalculatorButton text="AC" type="function" onPress={() => handlePress('AC')} />
          <CalculatorButton text="C" type="function" onPress={() => handlePress('C')} />
          <CalculatorButton text="%" type="function" onPress={() => handlePress('%')} />
          <CalculatorButton text="÷" type="operator" onPress={() => handlePress('÷')} />
        </View>

        <View style={styles.row}>
          <CalculatorButton text="7" type="number" onPress={() => handlePress('7')} />
          <CalculatorButton text="8" type="number" onPress={() => handlePress('8')} />
          <CalculatorButton text="9" type="number" onPress={() => handlePress('9')} />
          <CalculatorButton text="×" type="operator" onPress={() => handlePress('×')} />
        </View>

        <View style={styles.row}>
          <CalculatorButton text="4" type="number" onPress={() => handlePress('4')} />
          <CalculatorButton text="5" type="number" onPress={() => handlePress('5')} />
          <CalculatorButton text="6" type="number" onPress={() => handlePress('6')} />
          <CalculatorButton text="−" type="operator" onPress={() => handlePress('-')} />
        </View>

        <View style={styles.row}>
          <CalculatorButton text="1" type="number" onPress={() => handlePress('1')} />
          <CalculatorButton text="2" type="number" onPress={() => handlePress('2')} />
          <CalculatorButton text="3" type="number" onPress={() => handlePress('3')} />
          <CalculatorButton text="+" type="operator" onPress={() => handlePress('+')} />
        </View>

        <View style={styles.row}>
          <CalculatorButton text="+/-" type="function" onPress={() => handlePress('+/-')} />
          <CalculatorButton text="0" type="number" onPress={() => handlePress('0')} />
          <CalculatorButton text="." type="number" onPress={() => handlePress('.')} />
          <CalculatorButton text="=" type="action" onPress={() => handlePress('=')} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a', // Obsidian Premium Dark Background
    justifyContent: 'flex-end',
    paddingBottom: Platform.OS === 'ios' ? 100 : 80, // Padding for pill tabbar
    paddingHorizontal: 12,
  },
  displayContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    paddingHorizontal: 20,
    marginBottom: 10,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
  },
  expressionScroll: {
    flexGrow: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    width: '100%',
  },
  expressionText: {
    color: '#64748b', // Muted slate-gray equation string
    fontWeight: '500',
    textAlign: 'right',
    fontVariant: ['tabular-nums'],
    marginBottom: 8,
  },
  resultText: {
    color: '#ffffff', // High gloss white primary results
    fontWeight: '700',
    textAlign: 'right',
    fontVariant: ['tabular-nums'],
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  toggleBtn: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.04)',
    borderCurve: 'continuous',
  },
  sciToggle: {
    backgroundColor: 'rgba(129, 140, 248, 0.1)',
    borderColor: 'rgba(129, 140, 248, 0.15)',
  },
  sciActive: {
    backgroundColor: 'rgba(79, 70, 229, 0.3)',
    borderColor: 'rgba(129, 140, 248, 0.3)',
  },
  sciActiveText: {
    color: '#a5b4fc',
    fontWeight: '700',
  },
  toggleText: {
    color: '#94a3b8',
    fontSize: 13,
    fontWeight: '600',
  },
  btnPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.96 }],
  },
  keypadContainer: {
    width: '100%',
  },
  scientificGrid: {
    marginBottom: 6,
    backgroundColor: 'rgba(15, 23, 42, 0.45)', // Slight background container for scientific grid
    borderRadius: 24,
    padding: 6,
    borderCurve: 'continuous',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.03)',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
});
