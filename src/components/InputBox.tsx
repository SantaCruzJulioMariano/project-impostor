import { styles } from '@/constants/theme';
import { useState } from 'react';
import { Text, TextInput, TextInputProps, View } from 'react-native';


export type InputBoxProps = Omit<TextInputProps, 'value' | 'onChangeText' | 'style'> & {
  subtitle: string;
  value: string;
  onChangeText: (text: string) => void;
};

export default function InputBox({ subtitle, value, onChangeText, onFocus, onBlur, ...rest }: InputBoxProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View>
      <TextInput
        {...rest}
        style={[styles.input, focused && styles.focused]}
        value={value}
        onChangeText={onChangeText}
        onFocus={(e) => { setFocused(true); onFocus?.(e); }}
        onBlur={(e) => { setFocused(false); onBlur?.(e); }}
        placeholderTextColor={"#8649be"}
        accessibilityLabel={subtitle}
      />
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}