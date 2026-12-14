import { Redirect, usePathname } from 'expo-router';
import { NativeTabs } from 'expo-router/native-tabs';
import { useTheme } from '@/hooks/use-theme';
import { useServicesStore } from '@/store/services-store';

export default function TabsLayout() {
  const theme = useTheme();
  const pathname = usePathname();
  const launchLoginCompleted = useServicesStore(
    (state) => state.launchLoginCompleted
  );

  if (!launchLoginCompleted && pathname === '/') {
    return <Redirect href="/login" />;
  }

  return (
    <NativeTabs
      backgroundColor={theme.card}
      iconColor={{ default: theme.muted, selected: theme.primary }}
      labelStyle={{
        default: { color: theme.muted },
        selected: { color: theme.primary },
      }}
      indicatorColor={theme.border}
    >
      <NativeTabs.Trigger name="(services)">
        <NativeTabs.Trigger.Label>Services</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="wrench.and.screwdriver" md="build" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="car-info">
        <NativeTabs.Trigger.Label>Car Info</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="car.fill" md="directions_car" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="summary">
        <NativeTabs.Trigger.Label>Summary</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="chart.bar" md="bar_chart" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="settings">
        <NativeTabs.Trigger.Label>Settings</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="gearshape.fill" md="settings" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
