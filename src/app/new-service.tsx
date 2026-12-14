import { Stack, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';
import ServiceForm from '@/components/ServiceForm';
import { FontSize } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useSelectedCar, useServicesStore } from '@/store/services-store';
import {
  emptyServiceForm,
  type ServiceFormValues,
  toServiceData,
} from '@/utils/service-form';

export default function NewServiceModal() {
  const router = useRouter();
  const theme = useTheme();
  const selectedCar = useSelectedCar();
  const addService = useServicesStore((state) => state.addService);
  const carLabel = `${selectedCar.year} ${selectedCar.make} ${selectedCar.model}`;

  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));

  async function handleSubmit(values: ServiceFormValues) {
    await addService(toServiceData(values, selectedCar));
    close();
  }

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
      <ServiceForm
        initialValues={emptyServiceForm()}
        submitLabel="Save service"
        carLabel={carLabel}
        onSubmit={handleSubmit}
      />
    </>
  );
}

const styles = StyleSheet.create({
  cancelText: {
    fontSize: FontSize.body,
  },
  pressed: {
    opacity: 0.6,
  },
});
