import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import EmptyState from '@/components/EmptyState';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useService, useServicesStore } from '@/store/services-store';
import { formatDate } from '@/utils/format';

export default function ServiceDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  // Task 5: Read item and loading status from the global Zustand store
  const service = useService(id ?? '');
  const status = useServicesStore((state) => state.status);
  const load = useServicesStore((state) => state.load);

  function handleBack() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  if (status === 'idle' || status === 'loading') {
    return (
      <>
        <Stack.Screen options={{ title: '' }} />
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
        <Stack.Screen options={{ title: 'Error' }} />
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
        <Stack.Screen options={{ title: 'Service not found' }} />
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
            onPress={handleBack}
            style={({ pressed }) => [
              styles.backButton,
              { backgroundColor: theme.primary },
              pressed && styles.pressed,
            ]}
          >
            <Text style={[styles.backButtonText, { color: theme.onPrimary }]}>
              Back to the list
            </Text>
          </Pressable>
        </View>
      </>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: service.title,
          headerRight: () => (
            <Pressable
              onPress={() => router.push(`/edit-service/${service.id}`)}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Edit service"
              style={({ pressed }) => [
                styles.editButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={[styles.editButtonText, { color: theme.primary }]}>
                Edit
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
          <View style={[styles.photoWrapper, { backgroundColor: theme.photoBg }]}>
            <Image
              source={{ uri: service.photoUrl }}
              style={styles.photo}
              resizeMode="contain"
            />
            <Text
              style={[
                styles.badge,
                { backgroundColor: theme.primary, color: theme.onPrimary },
              ]}
            >
              {service.category}
            </Text>
          </View>

          <View style={styles.body}>
            <Text style={[styles.title, { color: theme.text }]}>
              {service.title}
            </Text>
            <Text style={[styles.car, { color: theme.primary }]}>
              {service.car}
            </Text>

            {/* Row of key metrics as small boxes */}
            <View style={styles.metricsRow}>
              <View
                style={[
                  styles.metricBox,
                  { backgroundColor: theme.card, borderColor: theme.border },
                ]}
              >
                <Text style={[styles.metricValue, { color: theme.text }]}>
                  {service.mileageKm.toLocaleString()} km
                </Text>
                <Text style={[styles.metricLabel, { color: theme.muted }]}>
                  mileage
                </Text>
              </View>

              <View
                style={[
                  styles.metricBox,
                  { backgroundColor: theme.card, borderColor: theme.border },
                ]}
              >
                <Text style={[styles.metricValue, { color: theme.primary }]}>
                  {service.costBam} KM
                </Text>
                <Text style={[styles.metricLabel, { color: theme.muted }]}>
                  cost
                </Text>
              </View>

              <View
                style={[
                  styles.metricBox,
                  { backgroundColor: theme.card, borderColor: theme.border },
                ]}
              >
                <Text style={[styles.metricValue, { color: theme.text }]}>
                  {formatDate(service.date)}
                </Text>
                <Text style={[styles.metricLabel, { color: theme.muted }]}>
                  date
                </Text>
              </View>
            </View>

            {/* Full label-value details box */}
            <View
              style={[
                styles.infoBox,
                { backgroundColor: theme.card, borderColor: theme.border },
              ]}
            >
              <View style={[styles.row, { borderBottomColor: theme.border }]}>
                <Text style={[styles.rowLabel, { color: theme.muted }]}>
                  Service shop
                </Text>
                <Text style={[styles.rowValue, { color: theme.text }]}>
                  {service.shop}
                </Text>
              </View>

              <View style={styles.rowLast}>
                <Text style={[styles.rowLabel, { color: theme.muted }]}>
                  Category
                </Text>
                <Text style={[styles.rowValue, { color: theme.text }]}>
                  {service.category}
                </Text>
              </View>
            </View>

            {/* Notes section with fallback text when empty */}
            <View
              style={[
                styles.notesSection,
                { backgroundColor: theme.card, borderColor: theme.border },
              ]}
            >
              <Text style={[styles.notesHeading, { color: theme.text }]}>
                Notes
              </Text>
              <Text style={[styles.notes, { color: theme.muted }]}>
                {service.notes || 'No notes for this service.'}
              </Text>
            </View>

            {/* Back to the list button safe for direct URL navigation */}
            <Pressable
              onPress={handleBack}
              style={({ pressed }) => [
                styles.backButton,
                { backgroundColor: theme.primary },
                pressed && styles.pressed,
              ]}
            >
              <Text style={[styles.backButtonText, { color: theme.onPrimary }]}>
                Back to the list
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
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.md,
  },
  maxWidthBox: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
  },
  photoWrapper: {
    width: '100%',
    aspectRatio: 16 / 9,
    padding: Spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  badge: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.pill,
    fontSize: FontSize.small,
    fontWeight: 'bold',
    overflow: 'hidden',
  },
  body: {
    padding: Spacing.md,
    gap: Spacing.md,
  },
  title: {
    fontSize: FontSize.hero,
    fontWeight: 'bold',
  },
  car: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
  metricsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  metricBox: {
    flex: 1,
    borderRadius: Radius.md,
    borderWidth: 1,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.xs,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
  },
  metricValue: {
    fontSize: FontSize.small,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  metricLabel: {
    fontSize: FontSize.small,
    textAlign: 'center',
  },
  infoBox: {
    borderRadius: Radius.md,
    borderWidth: 1,
    padding: Spacing.md,
    gap: Spacing.sm,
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
  notesSection: {
    borderRadius: Radius.md,
    borderWidth: 1,
    padding: Spacing.md,
    gap: Spacing.xs,
  },
  notesHeading: {
    fontSize: FontSize.body,
    fontWeight: 'bold',
  },
  notes: {
    fontSize: FontSize.body,
    lineHeight: 22,
  },
  backButton: {
    borderRadius: Radius.sm,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  backButtonText: {
    fontSize: FontSize.body,
    fontWeight: 'bold',
  },
  editButton: {
    paddingHorizontal: Spacing.xs,
    paddingVertical: Spacing.xs,
  },
  editButtonText: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.6,
  },
});
