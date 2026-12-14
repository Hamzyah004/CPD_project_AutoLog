/*
 * AutoLog's navigators (Lab 8 Task 1)
 *
 * Root Stack                        src/app/_layout.tsx
 * ├── (tabs)        NativeTabs      src/app/(tabs)/_layout.tsx
 * │   ├── (services) Stack          src/app/(tabs)/(services)/_layout.tsx
 * │   │   ├── index                 Services Log (/)
 * │   │   └── service/[id]          Service details (/service/[id])
 * │   ├── car-info   Stack          src/app/(tabs)/car-info/_layout.tsx
 * │   │   └── index                 Car Info (/car-info)
 * │   ├── summary    Stack          src/app/(tabs)/summary/_layout.tsx
 * │   │   └── index                 Summary (/summary)
 * │   └── settings   Stack          src/app/(tabs)/settings/_layout.tsx
 * │       └── index                 App Settings (/settings)
 * ├── login                         Sign In / Register (/login)
 * ├── select-car                    Select Your Car (/select-car)
 * ├── new-service                   New service (modal)
 * ├── edit-service/[id]             Edit service (modal)
 * ├── new-car                       Add a New Car (modal)
 * ├── app-settings                  App Settings from Select Car (/app-settings)
 * ├── about                         About AutoLog (/about)
 * └── +not-found
 */
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { useHeaderOptions } from '@/hooks/use-header-options';
import { useTheme } from '@/hooks/use-theme';
import { useServicesStore } from '@/store/services-store';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

export default function RootLayout() {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const theme = useTheme();
  const headerOptions = useHeaderOptions();

  // Task 2: Load shared services once when the app starts
  const load = useServicesStore((state) => state.load);
  useEffect(() => {
    load();
  }, [load]);

  const baseTheme = isDark ? DarkTheme : DefaultTheme;
  const navigationTheme = {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      primary: theme.primary,
      background: theme.background,
      card: theme.background,
      text: theme.text,
      border: theme.border,
    },
  };

  return (
    <ThemeProvider value={navigationTheme}>
      <StatusBar style="auto" />
      <Stack screenOptions={headerOptions}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="login"
          options={{
            title: 'AutoLog',
            headerBackVisible: false,
            animation: 'fade',
          }}
        />
        <Stack.Screen
          name="select-car"
          options={{
            title: 'AutoLog',
            headerBackVisible: false,
            animationTypeForReplace: 'pop',
          }}
        />
        <Stack.Screen
          name="new-service"
          options={{ presentation: 'modal', title: 'New service' }}
        />
        <Stack.Screen
          name="edit-service/[id]"
          options={{ presentation: 'modal', title: 'Edit service' }}
        />
        <Stack.Screen
          name="new-car"
          options={{ presentation: 'modal', title: 'Add a New Car' }}
        />
        <Stack.Screen
          name="app-settings"
          options={{ title: 'App Settings' }}
        />
        <Stack.Screen name="about" options={{ title: 'About AutoLog' }} />
        <Stack.Screen name="+not-found" options={{ title: 'Not Found' }} />
      </Stack>
    </ThemeProvider>
  );
}
