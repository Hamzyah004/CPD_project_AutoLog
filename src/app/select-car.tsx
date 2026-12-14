import { Stack, useRouter } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { cars } from '@/data/services';
import { useTheme } from '@/hooks/use-theme';
import { useServicesStore } from '@/store/services-store';

export default function SelectCarScreen() {
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const selectCar = useServicesStore((state) => state.selectCar);

  const columns = width >= 900 ? 3 : width >= 600 ? 2 : 1;
  const cardWidth =
    (width - 2 * Spacing.md - (columns - 1) * Spacing.md) / columns;

  return (
    <>
      <Stack.Screen
        options={{
          title: 'AutoLog',
          headerRight: () => (
            <Pressable
              onPress={() => router.push('/app-settings')}
              hitSlop={12}
              accessibilityRole="button"
              accessibilityLabel="Open Settings"
              style={({ pressed }) => [
                styles.headerIconBtn,
                pressed && styles.pressed,
              ]}
            >
              <SymbolView
                name="gearshape.fill"
                size={20}
                tintColor={theme.text}
                fallback={
                  <Text style={[styles.fallbackIcon, { color: theme.text }]}>
                    ⚙
                  </Text>
                }
              />
            </Pressable>
          ),
        }}
      />
      <ScrollView
        style={{ backgroundColor: theme.background }}
      contentContainerStyle={[
        styles.scrollContent,
        { paddingBottom: Spacing.lg + insets.bottom },
      ]}
    >
      <View style={styles.headerTextCol}>
        <Text style={[styles.pageTitle, { color: theme.text }]}>
          Select Your Car
        </Text>
        <Text style={[styles.subtitleText, { color: theme.muted }]}>
          Choose a previously added vehicle or add a new one
        </Text>
      </View>

      <View style={styles.grid}>
        {cars.map((car) => (
          <Pressable
            key={car.id}
            onPress={() => {
              selectCar(car.id);
              router.push('/');
            }}
            style={({ pressed }) => [
              styles.carCard,
              { backgroundColor: theme.card, borderColor: theme.border },
              pressed && styles.pressed,
              { width: cardWidth },
            ]}
          >
            <View
              style={[styles.carImageBanner, { backgroundColor: theme.photoBg }]}
            >
              <Image
                source={{ uri: car.photoUrl }}
                style={styles.carImage}
                resizeMode="contain"
              />
              <Text
                style={[
                  styles.carBadge,
                  { backgroundColor: theme.primary, color: theme.onPrimary },
                ]}
              >
                {car.year}
              </Text>
            </View>
            <View style={styles.carCardBody}>
              <Text style={[styles.carCardTitle, { color: theme.text }]}>
                {car.year} {car.make} {car.model}
              </Text>
              <Text style={[styles.carCardDetails, { color: theme.muted }]}>
                {car.engine}
              </Text>
              <Text style={[styles.carCardMeta, { color: theme.primary }]}>
                Plate: {car.licensePlate} ·{' '}
                {car.currentMileageKm.toLocaleString()} km
              </Text>
            </View>
          </Pressable>
        ))}
      </View>

      <Pressable
        onPress={() => router.push('/new-car')}
        style={({ pressed }) => [
          styles.primaryButton,
          { backgroundColor: theme.primary },
          pressed && styles.pressed,
        ]}
      >
        <Text style={[styles.primaryButtonText, { color: theme.onPrimary }]}>
          + Add New Car
        </Text>
      </Pressable>
    </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  headerIconBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fallbackIcon: {
    fontSize: 22,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    gap: Spacing.md,
  },
  headerTextCol: {
    gap: Spacing.xs,
  },
  pageTitle: {
    fontSize: FontSize.title,
    fontWeight: 'bold',
  },
  subtitleText: {
    fontSize: FontSize.small,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  carCard: {
    borderRadius: Radius.md,
    borderWidth: 1,
    overflow: 'hidden',
  },
  carImageBanner: {
    width: '100%',
    aspectRatio: 16 / 9,
    padding: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  carImage: {
    width: '100%',
    height: '100%',
  },
  carBadge: {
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
  carCardBody: {
    padding: Spacing.md,
    gap: Spacing.xs,
  },
  carCardTitle: {
    fontSize: FontSize.body,
    fontWeight: 'bold',
  },
  carCardDetails: {
    fontSize: FontSize.small,
  },
  carCardMeta: {
    fontSize: FontSize.small,
    fontWeight: '600',
  },
  primaryButton: {
    borderRadius: Radius.sm,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  primaryButtonText: {
    fontSize: FontSize.body,
    fontWeight: 'bold',
  },
  pressed: {
    opacity: 0.6,
  },
});
