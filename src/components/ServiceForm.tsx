import { useHeaderHeight } from 'expo-router/react-navigation';
import { useRef, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  type TextInputInstance,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FilterChip from '@/components/FilterChip';
import FormField from '@/components/FormField';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { ServiceCategory } from '@/types';
import {
  type ServiceFormValues,
  validateService,
} from '@/utils/service-form';

const CATEGORIES: ServiceCategory[] = [
  'maintenance',
  'repair',
  'inspection',
  'tires',
];

type ServiceFormProps = {
  initialValues: ServiceFormValues;
  submitLabel: string;
  carLabel: string;
  onSubmit: (values: ServiceFormValues) => Promise<void>;
};

export default function ServiceForm({
  initialValues,
  submitLabel,
  carLabel,
  onSubmit,
}: ServiceFormProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();

  const [values, setValues] = useState<ServiceFormValues>(initialValues);
  const [showErrors, setShowErrors] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const shopRef = useRef<TextInputInstance>(null);
  const dateRef = useRef<TextInputInstance>(null);
  const mileageRef = useRef<TextInputInstance>(null);
  const costRef = useRef<TextInputInstance>(null);

  function set<K extends keyof ServiceFormValues>(
    key: K,
    value: ServiceFormValues[K]
  ) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  // Errors are derived on every render, shown only after the first press of Save
  const errors = validateService(values);
  const visibleErrors = showErrors ? errors : {};
  const isValid = Object.keys(errors).length === 0;

  async function submit() {
    setShowErrors(true);
    if (!isValid || saving) return;

    setSaving(true);
    setSaveError(null);
    try {
      await onSubmit(values);
    } catch {
      setSaveError('Could not save the service. Try again.');
      setSaving(false);
    }
  }

  return (
    <KeyboardAvoidingView
      behavior="padding"
      keyboardVerticalOffset={headerHeight}
      style={[styles.flex, { backgroundColor: theme.background }]}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Spacing.lg + insets.bottom },
        ]}
      >
        <View style={styles.maxWidthBox}>
          <Text style={[styles.subtitle, { color: theme.muted }]}>
            Vehicle: {carLabel}
          </Text>

          <View
            style={[
              styles.card,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <FormField
              label="Service title"
              placeholder="e.g. Small Service – Oil & Filters"
              value={values.title}
              onChangeText={(text) => set('title', text)}
              error={visibleErrors.title}
              autoCapitalize="sentences"
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => shopRef.current?.focus()}
            />

            <FormField
              ref={shopRef}
              label="Service shop"
              placeholder="e.g. AC Quattro Sarajevo"
              value={values.shop}
              onChangeText={(text) => set('shop', text)}
              error={visibleErrors.shop}
              autoCapitalize="words"
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => dateRef.current?.focus()}
            />

            <FormField
              ref={dateRef}
              label="Date (DD.MM.YYYY)"
              placeholder="e.g. 07.12.2026"
              value={values.date}
              onChangeText={(text) => set('date', text)}
              error={visibleErrors.date}
              keyboardType="numbers-and-punctuation"
              maxLength={10}
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => mileageRef.current?.focus()}
            />

            <FormField
              ref={mileageRef}
              label="Mileage (km)"
              placeholder="e.g. 125500"
              value={values.mileage}
              onChangeText={(text) => set('mileage', text)}
              error={visibleErrors.mileage}
              keyboardType="number-pad"
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => costRef.current?.focus()}
            />

            <FormField
              ref={costRef}
              label="Cost (KM)"
              placeholder="e.g. 240,5"
              value={values.cost}
              onChangeText={(text) => set('cost', text)}
              error={visibleErrors.cost}
              keyboardType="decimal-pad"
              returnKeyType="done"
            />

            {/* Category choice chips (starts empty so user must choose) */}
            <View style={styles.sectionGroup}>
              <Text style={[styles.label, { color: theme.text }]}>
                Category
              </Text>
              <View style={styles.chips} accessibilityRole="radiogroup">
                {CATEGORIES.map((category) => (
                  <FilterChip
                    key={category}
                    label={category}
                    selected={values.category === category}
                    onPress={() => set('category', category)}
                  />
                ))}
              </View>
              {visibleErrors.category ? (
                <Text style={[styles.error, { color: theme.danger }]}>
                  {visibleErrors.category}
                </Text>
              ) : null}
            </View>

            {/* Switch to reveal optional Notes input */}
            <View style={styles.switchRow}>
              <Text style={[styles.label, { color: theme.text }]}>
                Add notes
              </Text>
              <Switch
                value={values.hasNotes}
                onValueChange={(on) => set('hasNotes', on)}
                trackColor={{ true: theme.primary, false: theme.border }}
                accessibilityLabel="Add notes"
              />
            </View>

            {values.hasNotes ? (
              <FormField
                label="Notes"
                placeholder="e.g. Replaced Castrol 5W-30 oil and MANN filters"
                value={values.notes}
                onChangeText={(text) => set('notes', text)}
                error={visibleErrors.notes}
                multiline
                style={styles.textArea}
              />
            ) : null}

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

            {saveError ? (
              <Text style={[styles.error, { color: theme.danger }]}>
                {saveError}
              </Text>
            ) : null}

            <Pressable
              onPress={submit}
              disabled={saving}
              accessibilityRole="button"
              accessibilityState={{ disabled: saving, busy: saving }}
              style={({ pressed }) => [
                styles.submitButton,
                { backgroundColor: theme.primary },
                (pressed || saving) && styles.pressed,
              ]}
            >
              {saving ? (
                <ActivityIndicator color={theme.onPrimary} />
              ) : (
                <Text
                  style={[styles.submitButtonText, { color: theme.onPrimary }]}
                >
                  {submitLabel}
                </Text>
              )}
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    padding: Spacing.md,
  },
  maxWidthBox: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    gap: Spacing.md,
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
  sectionGroup: {
    gap: Spacing.xs,
  },
  label: {
    fontSize: FontSize.small,
    fontWeight: '600',
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.xs,
  },
  textArea: {
    minHeight: 88,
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
  error: {
    fontSize: FontSize.small,
  },
  submitButton: {
    minHeight: 48,
    borderRadius: Radius.sm,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButtonText: {
    fontSize: FontSize.body,
    fontWeight: 'bold',
  },
  pressed: {
    opacity: 0.6,
  },
});
