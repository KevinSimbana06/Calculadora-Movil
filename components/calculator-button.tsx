import { Dimensions, StyleSheet, Text, TouchableOpacity } from 'react-native';

const {width} = Dimensions.get('window');

const buttonWidth = width / 4-15; 

interface CalculatorButtonProps {
    text: string;
    onPress: () => void;
    type?: 'number' | 'operator' | 'function';
    isDoubleWidth?: boolean;
}


export function CalculatorButton({text, onPress, type = 'number', isDoubleWidth = false}: CalculatorButtonProps) {
    const buttonStyles = [
        styles.button,
        type === 'operator' ? styles.orange : type === 'function' ? styles.light : null,
        isDoubleWidth && styles.doubleWidth,
    ];

    const textStyles = [
        styles.text,
        type ==='function' ? styles.textLight:styles.textDark,
    ];

    return (
    <TouchableOpacity onPress={onPress} style={buttonStyles}>
      <Text style={textStyles}>{text}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#333333',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: buttonWidth / 2,
    width: buttonWidth,
    height: buttonWidth,
    margin: 5,
  },
  doubleWidth: {
    width: buttonWidth * 2 + 10, 
    alignItems: 'flex-start', 
    paddingLeft: 30,
  },
  text: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '500',
  },
  textDark: {
    color: '#fff', 
  },
  textLight: {
    color: '#000', 
  },

  dark: {}, 

  orange: {
    backgroundColor: '#FF9500',
  },
  light: {
    backgroundColor: '#A5A5A5', 
  },
});
