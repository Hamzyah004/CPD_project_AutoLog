import { Stack, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';
import HeaderBackButton from '@/components/HeaderBackButton';
import { FontSize, Spacing } from '@/constants/theme';
import { useHeaderOptions } from '@/hooks/use-header-options';
import { useTheme } from '@/hooks/use-theme';

export const unstable_settings = {
  initialRouteName: 'index',
};

export default function ServicesLayout() {
  const router = useRouter();
  const headerOptions = useHeaderOptions();
  const theme = useTheme();

  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen
        name="index"
        options={{
          title: 'Services Log',
          headerLeft: () => (
            <HeaderBackButton
              onPress={() => router.replace('/select-car')}
              label="Back to Select Car"
            />
          ),
          headerRight: () => (
            <Pressable
              onPress={() => router.push('/new-service')}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Add new service"
              style={({ pressed }) => [
                styles.addButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={[styles.addButtonText, { color: theme.primary }]}>
                Add
              </Text>
            </Pressable>
          ),
        }}
      />
      <Stack.Screen name="service/[id]" options={{ title: '' }} />
    </Stack>
  );
}

const styles = StyleSheet.create({
  addButton: {
    paddingHorizontal: Spacing.xs,
    paddingVertical: Spacing.xs,
  },
  addButtonText: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.6,
  },
});
