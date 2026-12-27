import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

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

const styles = StyleSheet.create({
  input: {
    borderWidth: 1.5, borderColor: "#ba33de", borderRadius: 8,
    paddingHorizontal: 12, paddingVertical: 10, fontSize: 16, color: "#bf8fe7",
  },
  focused: { borderColor: "#631eb2" },
  subtitle: { marginTop: 6, fontSize: 13, color: "#8649be" },
});
