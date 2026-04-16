import * as Haptics from 'expo-haptics';
import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { CalculatorButton } from '../components/calculator-button';

const CalculatorApp = () => {


  const [displayValue, setDisplayValue] = useState('');
  const [displayValueResult, setDisplayValueResult] = useState('0');

 
  const handleNumber = (number: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setDisplayValue((prev) => prev + number);
  };


  const handleOperator = (op: string) => {

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (displayValue.endsWith(' ')) return;
    if (displayValue === '' && op !== '-') return;
    setDisplayValue((prev) => prev + ' ' + op + ' ');
  };


  const handleClear = () => {
    Haptics.selectionAsync();
    setDisplayValue('');
    setDisplayValueResult('0');
  };


  const handleDelete = () => {
    Haptics.selectionAsync();
    if (displayValue.endsWith(' ')) {
      setDisplayValue(displayValue.slice(0, -3));
    } else {
      setDisplayValue(displayValue.slice(0, -1));
    }
    setDisplayValueResult('0');
  };


  const handleEquals = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
try {
      if (!displayValue) return;

  
      const mathExpression = displayValue
        .replace(/x/g, '*')
        .replace(/÷/g, '/');
      
      const calculatedResult = eval(mathExpression);
      
      setDisplayValueResult(calculatedResult.toString());
    } catch (error) {
      setDisplayValueResult('Error');
    }
  };

  return (
  <SafeAreaView style={styles.container}>

      <View style={styles.displayContainer}>
        <Text style={styles.display}>{displayValue}</Text>
        <Text style={styles.display}>{displayValueResult}</Text>
      </View>


      <View style={styles.keypadContainer}>

        <View style={styles.row}>
          <CalculatorButton text="C" type="function" onPress={handleClear} />
          <CalculatorButton text="+/-" type="function" onPress={() => {}} />
          <CalculatorButton text="del" type="function" onPress={handleDelete} />
          <CalculatorButton text="÷" type="operator" onPress={() => handleOperator('/')} />
        </View>

        <View style={styles.row}>
          <CalculatorButton text="7" onPress={() => handleNumber('7')} />
          <CalculatorButton text="8" onPress={() => handleNumber('8')} />
          <CalculatorButton text="9" onPress={() => handleNumber('9')} />
          <CalculatorButton text="x" type="operator" onPress={() => handleOperator('*')} />
        </View>

        <View style={styles.row}>
          <CalculatorButton text="4" onPress={() => handleNumber('4')} />
          <CalculatorButton text="5" onPress={() => handleNumber('5')} />
          <CalculatorButton text="6" onPress={() => handleNumber('6')} />
          <CalculatorButton text="-" type="operator" onPress={() => handleOperator('-')} />
        </View>

        <View style={styles.row}>
          <CalculatorButton text="1" onPress={() => handleNumber('1')} />
          <CalculatorButton text="2" onPress={() => handleNumber('2')} />
          <CalculatorButton text="3" onPress={() => handleNumber('3')} />
          <CalculatorButton text="+" type="operator" onPress={() => handleOperator('+')} />
        </View>

        <View style={styles.row}>
          <CalculatorButton text="0" isDoubleWidth onPress={() => handleNumber('0')} />
          <CalculatorButton text="." onPress={() => handleNumber('.')} />
          <CalculatorButton text="=" type="operator" onPress={handleEquals} />
        </View>
      </View>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  displayContainer: {
    flex: 1, 
    justifyContent: 'flex-end', 
    alignItems: 'flex-end',
    padding: 20,
  },
  display: {
    color: '#fff',
    fontSize: 60,
    fontWeight: '300',
  },
  keypadContainer: {
    paddingBottom: 20, 
  },
  row: {
    flexDirection: 'row', 
    justifyContent: 'space-between',
    paddingHorizontal: 10, 
    marginBottom: 5,
  },
});
export default CalculatorApp;
