import { useColorScheme } from 'react-native';
import { useTheme } from '@/hooks/use-theme';

export function useHeaderOptions() {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const theme = useTheme();

  return {
    headerTransparent: false,
    headerStyle: { backgroundColor: theme.background },
    headerTintColor: theme.text,
    headerShadowVisible: false,
    headerBackButtonDisplayMode: 'minimal',
    headerUserInterfaceStyle: isDark ? 'dark' : 'light',
    headerTitleStyle: { fontWeight: 'bold' },
    contentStyle: { backgroundColor: theme.background },
  } as const;
}
