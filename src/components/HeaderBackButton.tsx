import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, Text } from 'react-native';
import { useTheme } from '@/hooks/use-theme';

type HeaderBackButtonProps = {
  onPress: () => void;
  label?: string;
};

export default function HeaderBackButton({
  onPress,
  label = 'Go back',
}: HeaderBackButtonProps) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      hitSlop={12}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <SymbolView
        name="chevron.left"
        size={20}
        weight="semibold"
        tintColor={theme.text}
        fallback={
          <Text style={[styles.fallbackText, { color: theme.text }]}>‹</Text>
        }
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fallbackText: {
    fontSize: 28,
    lineHeight: 30,
  },
  pressed: {
    opacity: 0.6,
  },
});
