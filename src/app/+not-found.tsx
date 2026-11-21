import { Link, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function NotFoundScreen() {
  const theme = useTheme();

  return (
    <>
      <Stack.Screen options={{ title: 'Not Found' }} />
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <Text style={[styles.title, { color: theme.text }]}>Page not found</Text>
        <Text style={[styles.message, { color: theme.muted }]}>
          The address you opened does not match any screen in AutoLog.
        </Text>
        <Link
          href="/"
          replace
          style={[
            styles.button,
            { backgroundColor: theme.primary, color: theme.onPrimary },
          ]}
        >
          Back to AutoLog
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  title: {
    fontSize: FontSize.hero,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  message: {
    fontSize: FontSize.body,
    textAlign: 'center',
    maxWidth: 400,
  },
  button: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.sm,
    fontSize: FontSize.body,
    fontWeight: 'bold',
    overflow: 'hidden',
  },
});
