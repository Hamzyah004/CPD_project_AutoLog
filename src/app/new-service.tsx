import { Stack, useRouter } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { getSelectedCar } from '@/data/selected-car';
import { useTheme } from '@/hooks/use-theme';

export default function NewServiceModal() {
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const selectedCar = getSelectedCar();

  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));

  return (
    <>
      <Stack.Screen
        options={{
          title: 'New service',
          headerLeft: () => (
            <Pressable
              onPress={close}
              hitSlop={8}
              accessibilityRole="button"
              style={({ pressed }) => [pressed && styles.pressed]}
            >
              <Text style={[styles.cancelText, { color: theme.primary }]}>
                Cancel
              </Text>
            </Pressable>
          ),
        }}
      />
      <ScrollView
        style={{ backgroundColor: theme.background }}
        contentContainerStyle={[
          styles.container,
          { paddingBottom: Spacing.lg + insets.bottom },
        ]}
      >
        <View style={styles.maxWidthBox}>
          <Text style={[styles.subtitle, { color: theme.muted }]}>
            Vehicle: {selectedCar.year} {selectedCar.make} {selectedCar.model}
          </Text>

          <View
            style={[
              styles.card,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <View style={styles.fieldGroup}>
              <Text style={[styles.label, { color: theme.text }]}>
                Service Title
              </Text>
              <TextInput
                placeholder="e.g. Small Service – Oil & Filters"
                style={[
                  styles.input,
                  {
                    backgroundColor: theme.surface,
                    color: theme.text,
                    borderColor: theme.border,
                  },
                ]}
                placeholderTextColor={theme.muted}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={[styles.label, { color: theme.text }]}>
                Service Shop
              </Text>
              <TextInput
                placeholder="e.g. AC Quattro Sarajevo"
                style={[
                  styles.input,
                  {
                    backgroundColor: theme.surface,
                    color: theme.text,
                    borderColor: theme.border,
                  },
                ]}
                placeholderTextColor={theme.muted}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={[styles.label, { color: theme.text }]}>Date</Text>
              <TextInput
                placeholder="e.g. 2026-11-29"
                style={[
                  styles.input,
                  {
                    backgroundColor: theme.surface,
                    color: theme.text,
                    borderColor: theme.border,
                  },
                ]}
                placeholderTextColor={theme.muted}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={[styles.label, { color: theme.text }]}>
                Mileage (km)
              </Text>
              <TextInput
                placeholder="e.g. 125500"
                keyboardType="numeric"
                style={[
                  styles.input,
                  {
                    backgroundColor: theme.surface,
                    color: theme.text,
                    borderColor: theme.border,
                  },
                ]}
                placeholderTextColor={theme.muted}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={[styles.label, { color: theme.text }]}>
                Cost (KM)
              </Text>
              <TextInput
                placeholder="e.g. 250"
                keyboardType="numeric"
                style={[
                  styles.input,
                  {
                    backgroundColor: theme.surface,
                    color: theme.text,
                    borderColor: theme.border,
                  },
                ]}
                placeholderTextColor={theme.muted}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={[styles.label, { color: theme.text }]}>
                Notes (Optional)
              </Text>
              <TextInput
                placeholder="Parts replaced, oil brand, warranty notes..."
                multiline
                style={[
                  styles.input,
                  styles.textArea,
                  {
                    backgroundColor: theme.surface,
                    color: theme.text,
                    borderColor: theme.border,
                  },
                ]}
                placeholderTextColor={theme.muted}
              />
            </View>

            <Pressable
              onPress={() => console.log('Open phone camera for receipt media')}
              style={({ pressed }) => [
                styles.mediaButton,
                {
                  backgroundColor: theme.accentBg,
                  borderColor: theme.accentBorder,
                },
                pressed && styles.pressed,
              ]}
            >
              <Text style={[styles.mediaButtonText, { color: theme.accentText }]}>
                📷 Add Receipt / Media (Phone Camera - Optional)
              </Text>
            </Pressable>

            <Pressable
              onPress={close}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.doneButton,
                { backgroundColor: theme.primary },
                pressed && styles.pressed,
              ]}
            >
              <Text style={[styles.doneButtonText, { color: theme.onPrimary }]}>
                Save Service Entry
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: Spacing.md,
  },
  maxWidthBox: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    gap: Spacing.md,
  },
  cancelText: {
    fontSize: FontSize.body,
  },
  subtitle: {
    fontSize: FontSize.small,
    fontWeight: '600',
  },
  card: {
    borderRadius: Radius.md,
    borderWidth: 1,
    padding: Spacing.md,
    gap: Spacing.md,
  },
  fieldGroup: {
    gap: Spacing.xs,
  },
  label: {
    fontSize: FontSize.small,
    fontWeight: '600',
  },
  input: {
    borderRadius: Radius.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    fontSize: FontSize.body,
    borderWidth: 1,
  },
  textArea: {
    minHeight: 72,
    textAlignVertical: 'top',
  },
  mediaButton: {
    borderRadius: Radius.sm,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    alignItems: 'center',
    borderWidth: 1,
  },
  mediaButtonText: {
    fontSize: FontSize.small,
    fontWeight: '600',
  },
  doneButton: {
    borderRadius: Radius.sm,
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  doneButtonText: {
    fontSize: FontSize.body,
    fontWeight: 'bold',
  },
  pressed: {
    opacity: 0.6,
  },
});
