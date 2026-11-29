import { Stack, useRouter } from 'expo-router';
import HeaderBackButton from '@/components/HeaderBackButton';
import { useHeaderOptions } from '@/hooks/use-header-options';

export default function CarInfoLayout() {
  const router = useRouter();
  const headerOptions = useHeaderOptions();

  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen
        name="index"
        options={{
          title: 'Car Info',
          headerLeft: () => (
            <HeaderBackButton
              onPress={() => router.navigate('/')}
              label="Back to Services Log"
            />
          ),
        }}
      />
    </Stack>
  );
}
