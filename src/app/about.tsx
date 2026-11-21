import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function AboutScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={[
        styles.container,
        { paddingBottom: Spacing.lg + insets.bottom },
      ]}
    >
      <View style={styles.maxWidthBox}>
        <View style={styles.logoWrap}>
          <Image
            source={require('@/assets/AutoLog_logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <Text style={[styles.title, { color: theme.text }]}>About AutoLog</Text>
        <Text style={[styles.body, { color: theme.muted }]}>
          AutoLog is a personal car service and maintenance log built with Expo
          and React Native. It helps car owners keep track of oil changes, brake
          repairs, tire swaps, technical inspections, mileage history, and total
          maintenance expenses across all their vehicles.
        </Text>

        <View
          style={[
            styles.card,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
        >
          <View style={[styles.row, { borderBottomColor: theme.border }]}>
            <Text style={[styles.rowLabel, { color: theme.muted }]}>App</Text>
            <Text style={[styles.rowValue, { color: theme.text }]}>AutoLog</Text>
          </View>
          <View style={[styles.row, { borderBottomColor: theme.border }]}>
            <Text style={[styles.rowLabel, { color: theme.muted }]}>Version</Text>
            <Text style={[styles.rowValue, { color: theme.text }]}>1.0.0</Text>
          </View>
          <View style={styles.rowLast}>
            <Text style={[styles.rowLabel, { color: theme.muted }]}>Course</Text>
            <Text style={[styles.rowValue, { color: theme.primary }]}>
              Cross-Platform Development
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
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
  logoWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.sm,
  },
  logo: {
    width: 140,
    height: 140,
  },
  title: {
    fontSize: FontSize.hero,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  body: {
    fontSize: FontSize.body,
    lineHeight: 24,
    textAlign: 'center',
  },
  card: {
    borderRadius: Radius.md,
    borderWidth: 1,
    padding: Spacing.md,
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.md,
    paddingBottom: Spacing.sm,
    borderBottomWidth: 1,
  },
  rowLast: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.md,
  },
  rowLabel: {
    fontSize: FontSize.body,
  },
  rowValue: {
    fontSize: FontSize.body,
    fontWeight: '600',
    flexShrink: 1,
    textAlign: 'right',
  },
});
