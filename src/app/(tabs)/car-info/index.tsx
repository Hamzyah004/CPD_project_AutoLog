import { Link } from 'expo-router';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useSelectedCar, useServicesStore } from '@/store/services-store';
import { formatDate } from '@/utils/format';

export default function CarInfoScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const selectedCar = useSelectedCar();
  const services = useServicesStore((state) => state.services);
  const status = useServicesStore((state) => state.status);

  const carServices = services.filter((item) => item.carId === selectedCar.id);
  const latestService =
    carServices.length > 0
      ? carServices.reduce((latest, item) =>
          item.date.localeCompare(latest.date) > 0 ? item : latest
        )
      : undefined;

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={[
        styles.container,
        { paddingBottom: Spacing.lg + insets.bottom },
      ]}
    >
      <View style={styles.maxWidthBox}>
        <View
          style={[
            styles.photoBanner,
            { backgroundColor: theme.photoBg, borderColor: theme.border },
          ]}
        >
          <Image
            source={{ uri: selectedCar.photoUrl }}
            style={styles.photo}
            resizeMode="contain"
          />
          <Text
            style={[
              styles.badge,
              { backgroundColor: theme.primary, color: theme.onPrimary },
            ]}
          >
            {selectedCar.year}
          </Text>
        </View>

        <View
          style={[
            styles.card,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
        >
          <View style={[styles.row, { borderBottomColor: theme.border }]}>
            <Text style={[styles.rowLabel, { color: theme.muted }]}>Make</Text>
            <Text style={[styles.rowValue, { color: theme.text }]}>
              {selectedCar.make}
            </Text>
          </View>
          <View style={[styles.row, { borderBottomColor: theme.border }]}>
            <Text style={[styles.rowLabel, { color: theme.muted }]}>Model</Text>
            <Text style={[styles.rowValue, { color: theme.text }]}>
              {selectedCar.model}
            </Text>
          </View>
          <View style={[styles.row, { borderBottomColor: theme.border }]}>
            <Text style={[styles.rowLabel, { color: theme.muted }]}>Year</Text>
            <Text style={[styles.rowValue, { color: theme.text }]}>
              {selectedCar.year}
            </Text>
          </View>
          <View style={[styles.row, { borderBottomColor: theme.border }]}>
            <Text style={[styles.rowLabel, { color: theme.muted }]}>Engine</Text>
            <Text style={[styles.rowValue, { color: theme.text }]}>
              {selectedCar.engine}
            </Text>
          </View>
          <View style={[styles.row, { borderBottomColor: theme.border }]}>
            <Text style={[styles.rowLabel, { color: theme.muted }]}>VIN</Text>
            <Text style={[styles.rowValue, { color: theme.text }]}>
              {selectedCar.vin}
            </Text>
          </View>
          <View style={[styles.row, { borderBottomColor: theme.border }]}>
            <Text style={[styles.rowLabel, { color: theme.muted }]}>
              License Plate
            </Text>
            <Text style={[styles.rowValue, { color: theme.primary }]}>
              {selectedCar.licensePlate}
            </Text>
          </View>
          <View style={styles.rowLast}>
            <Text style={[styles.rowLabel, { color: theme.muted }]}>
              Current Mileage
            </Text>
            <Text style={[styles.rowValue, { color: theme.text }]}>
              {selectedCar.currentMileageKm.toLocaleString()} km
            </Text>
          </View>
        </View>

        {status === 'idle' || status === 'loading' ? (
          <View
            style={[
              styles.card,
              styles.loadingCard,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <ActivityIndicator color={theme.primary} />
          </View>
        ) : latestService ? (
          <View
            style={[
              styles.card,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Latest Service
            </Text>
            <Text style={[styles.serviceName, { color: theme.text }]}>
              {latestService.title}
            </Text>
            <Text style={[styles.serviceMeta, { color: theme.muted }]}>
              {formatDate(latestService.date)} · {latestService.shop} ·{' '}
              {latestService.costBam} KM
            </Text>
            <Link
              href={`/service/${latestService.id}`}
              style={[styles.link, { color: theme.primary }]}
            >
              Open service details →
            </Link>
          </View>
        ) : (
          <View
            style={[
              styles.card,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Latest Service
            </Text>
            <Text style={[styles.serviceMeta, { color: theme.muted }]}>
              No services logged for this vehicle yet.
            </Text>
          </View>
        )}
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
  photoBanner: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: Radius.md,
    borderWidth: 1,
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
  card: {
    borderRadius: Radius.md,
    borderWidth: 1,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  loadingCard: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSize.title,
    fontWeight: 'bold',
  },
  serviceName: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
  serviceMeta: {
    fontSize: FontSize.small,
  },
  link: {
    fontSize: FontSize.body,
    fontWeight: '600',
    marginTop: Spacing.xs,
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
