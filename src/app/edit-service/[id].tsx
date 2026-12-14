import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import EmptyState from '@/components/EmptyState';
import ServiceForm from '@/components/ServiceForm';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { cars } from '@/data/services';
import { useTheme } from '@/hooks/use-theme';
import { useService, useServicesStore } from '@/store/services-store';
import {
  type ServiceFormValues,
  toFormValues,
  toServiceData,
} from '@/utils/service-form';

export default function EditServiceModal() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  // Task 5: Read item, status and update action from the global Zustand store
  const service = useService(id ?? '');
  const status = useServicesStore((state) => state.status);
  const load = useServicesStore((state) => state.load);
  const updateService = useServicesStore((state) => state.updateService);

  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));

  const cancelButton = () => (
    <Pressable
      onPress={close}
      hitSlop={8}
      accessibilityRole="button"
      style={({ pressed }) => [pressed && styles.pressed]}
    >
      <Text style={[styles.cancelText, { color: theme.primary }]}>Cancel</Text>
    </Pressable>
  );

  // Wait until store finishes loading before rendering the form (prevents empty form on deep link)
  if (status === 'idle' || status === 'loading') {
    return (
      <>
        <Stack.Screen
          options={{
            title: 'Edit service',
            headerLeft: cancelButton,
          }}
        />
        <View
          style={[
            styles.emptyContainer,
            { backgroundColor: theme.background },
          ]}
        >
          <ActivityIndicator size="large" color={theme.primary} />
        </View>
      </>
    );
  }

  if (status === 'error') {
    return (
      <>
        <Stack.Screen
          options={{
            title: 'Error',
            headerLeft: cancelButton,
          }}
        />
        <View
          style={[
            styles.emptyContainer,
            {
              backgroundColor: theme.background,
              paddingBottom: Spacing.lg + insets.bottom,
            },
          ]}
        >
          <EmptyState
            title="Could not load service"
            message="Please check your connection and try again."
          />
          <Pressable
            onPress={() => load()}
            style={({ pressed }) => [
              styles.backButton,
              { backgroundColor: theme.primary },
              pressed && styles.pressed,
            ]}
          >
            <Text style={[styles.backButtonText, { color: theme.onPrimary }]}>
              Try again
            </Text>
          </Pressable>
        </View>
      </>
    );
  }

  if (!service) {
    return (
      <>
        <Stack.Screen
          options={{
            title: 'Service not found',
            headerLeft: cancelButton,
          }}
        />
        <View
          style={[
            styles.emptyContainer,
            {
              backgroundColor: theme.background,
              paddingBottom: Spacing.lg + insets.bottom,
            },
          ]}
        >
          <EmptyState
            title="Service not found"
            message="No car service record matches this address."
          />
          <Pressable
            onPress={close}
            style={({ pressed }) => [
              styles.backButton,
              { backgroundColor: theme.primary },
              pressed && styles.pressed,
            ]}
          >
            <Text style={[styles.backButtonText, { color: theme.onPrimary }]}>
              Close
            </Text>
          </Pressable>
        </View>
      </>
    );
  }

  const car = cars.find((c) => c.id === service.carId) ?? cars[0];

  async function handleSubmit(values: ServiceFormValues) {
    await updateService(service!.id, toServiceData(values, car));
    close();
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Edit service',
          headerLeft: cancelButton,
        }}
      />
      <ServiceForm
        initialValues={toFormValues(service)}
        submitLabel="Save changes"
        carLabel={service.car}
        onSubmit={handleSubmit}
      />
    </>
  );
}

const styles = StyleSheet.create({
  cancelText: {
    fontSize: FontSize.body,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.md,
  },
  backButton: {
    borderRadius: Radius.sm,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: FontSize.body,
    fontWeight: 'bold',
  },
  pressed: {
    opacity: 0.6,
  },
});
