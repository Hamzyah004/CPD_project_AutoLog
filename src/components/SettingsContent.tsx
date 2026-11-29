import { Link, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type SettingsContentProps = {
  showSwitchCar?: boolean;
};

export default function SettingsContent({
  showSwitchCar = true,
}: SettingsContentProps) {
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={[
        styles.scrollContent,
        { paddingBottom: Spacing.lg + insets.bottom },
      ]}
    >
      <View style={styles.maxWidthBox}>
        <View
          style={[
            styles.cardBox,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
        >
          <View style={[styles.detailRow, { borderBottomColor: theme.border }]}>
            <Text style={[styles.detailLabel, { color: theme.muted }]}>
              Currency
            </Text>
            <Text style={[styles.detailValue, { color: theme.text }]}>
              BAM (KM)
            </Text>
          </View>
          <View style={[styles.detailRow, { borderBottomColor: theme.border }]}>
            <Text style={[styles.detailLabel, { color: theme.muted }]}>
              Distance Unit
            </Text>
            <Text style={[styles.detailValue, { color: theme.text }]}>
              Kilometers (km)
            </Text>
          </View>
          <View style={[styles.detailRow, { borderBottomColor: theme.border }]}>
            <Text style={[styles.detailLabel, { color: theme.muted }]}>
              Sort Order
            </Text>
            <Text style={[styles.detailValue, { color: theme.text }]}>
              Oldest to Newest
            </Text>
          </View>
          <View style={styles.detailRowLast}>
            <Text style={[styles.detailLabel, { color: theme.muted }]}>
              Service Reminders
            </Text>
            <Text style={[styles.detailValue, { color: theme.primary }]}>
              Enabled
            </Text>
          </View>
        </View>

        {showSwitchCar ? (
          <Pressable
            onPress={() => router.replace('/select-car')}
            style={({ pressed }) => [
              styles.secondaryButton,
              { backgroundColor: theme.secondaryBg, borderColor: theme.border },
              pressed && styles.pressed,
            ]}
          >
            <Text style={[styles.secondaryButtonText, { color: theme.text }]}>
              Switch Selected Car
            </Text>
          </Pressable>
        ) : null}

        <Pressable
          onPress={() => router.replace('/login')}
          style={({ pressed }) => [
            styles.logoutButton,
            { backgroundColor: theme.dangerBg, borderColor: theme.border },
            pressed && styles.pressed,
          ]}
        >
          <Text style={[styles.logoutButtonText, { color: theme.dangerText }]}>
            Log Out
          </Text>
        </Pressable>

        <View style={styles.aboutLinkWrap}>
          <Link
            href="/about"
            style={[styles.aboutLink, { color: theme.primary }]}
          >
            About AutoLog
          </Link>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
  },
  maxWidthBox: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    gap: Spacing.md,
  },
  cardBox: {
    borderRadius: Radius.md,
    borderWidth: 1,
    padding: Spacing.md,
    gap: Spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.md,
    paddingBottom: Spacing.sm,
    borderBottomWidth: 1,
  },
  detailRowLast: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.md,
  },
  detailLabel: {
    fontSize: FontSize.body,
  },
  detailValue: {
    fontSize: FontSize.body,
    fontWeight: '600',
    flexShrink: 1,
    textAlign: 'right',
  },
  secondaryButton: {
    borderRadius: Radius.sm,
    borderWidth: 1,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontSize: FontSize.small,
    fontWeight: '600',
  },
  logoutButton: {
    borderRadius: Radius.sm,
    borderWidth: 1,
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  logoutButtonText: {
    fontSize: FontSize.body,
    fontWeight: 'bold',
  },
  aboutLinkWrap: {
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  aboutLink: {
    fontSize: FontSize.body,
    fontWeight: '600',
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.md,
  },
  pressed: {
    opacity: 0.6,
  },
});
