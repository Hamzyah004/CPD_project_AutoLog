import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import EmptyState from '@/components/EmptyState';
import FilterChip from '@/components/FilterChip';
import ServiceCard from '@/components/ServiceCard';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { deleteService, fetchServices } from '@/data/api';
import { getSelectedCar } from '@/data/selected-car';
import { useTheme } from '@/hooks/use-theme';
import type { Car, ServiceCategory, ServiceLog } from '@/types';

type CategoryFilter = 'all' | ServiceCategory;
type SortOption = 'newest' | 'oldest' | 'cost';

const CATEGORIES: CategoryFilter[] = [
  'all',
  'maintenance',
  'repair',
  'inspection',
  'tires',
];

export default function ServicesListScreen() {
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const [selectedCar, setSelectedCar] = useState<Car>(() => getSelectedCar());
  const [serviceList, setServiceList] = useState<ServiceLog[]>([]);
  const [status, setStatus] = useState<'loading' | 'error' | 'ready'>('loading');
  const [attempt, setAttempt] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  useFocusEffect(
    useCallback(() => {
      const car = getSelectedCar();
      setSelectedCar((current) => {
        if (current.id !== car.id) {
          setFilter('all');
          return car;
        }
        return current;
      });

      let ignore = false;

      async function load() {
        try {
          const data = await fetchServices();
          if (!ignore) {
            setServiceList(data);
            setStatus('ready');
          }
        } catch {
          if (!ignore) {
            setStatus('error');
          }
        }
      }

      load();
      return () => {
        ignore = true;
      };
    }, [attempt])
  );

  async function refresh() {
    setRefreshing(true);
    try {
      const data = await fetchServices();
      setServiceList(data);
    } catch {
      // Keep existing items visible if pull-to-refresh fails
    } finally {
      setRefreshing(false);
    }
  }

  function confirmDelete(service: ServiceLog) {
    Alert.alert('Delete service?', `"${service.title}" will be removed.`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteService(service.id);
          setServiceList((list) => list.filter((s) => s.id !== service.id));
        },
      },
    ]);
  }

  // Responsive grid columns: 1 on phones, 2 from 600 dp, 3 from 900 dp
  const columns = width >= 900 ? 3 : width >= 600 ? 2 : 1;
  const cardWidth =
    (width - 2 * Spacing.md - (columns - 1) * Spacing.md) / columns;

  // Filter services for the selected car and calculate summary values with reduce
  const carServices = serviceList.filter((item) => item.carId === selectedCar.id);
  const totalExpenses = carServices.reduce((sum, item) => sum + item.costBam, 0);
  const maxServiceCost = carServices.reduce(
    (max, item) => (item.costBam > max ? item.costBam : max),
    0
  );

  // Filter by category and sort a copy so state array is never mutated
  const filteredServices =
    filter === 'all'
      ? carServices
      : carServices.filter((item) => item.category === filter);

  const visibleServices = [...filteredServices].sort((a, b) => {
    if (sortBy === 'newest') return b.date.localeCompare(a.date);
    if (sortBy === 'cost') return b.costBam - a.costBam;
    return a.date.localeCompare(b.date);
  });

  if (status === 'loading') {
    return (
      <View
        style={[styles.centerState, { backgroundColor: theme.background }]}
      >
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  if (status === 'error') {
    return (
      <View
        style={[styles.centerState, { backgroundColor: theme.background }]}
      >
        <Text style={[styles.errorText, { color: theme.text }]}>
          Could not load services
        </Text>
        <Pressable
          onPress={() => {
            setStatus('loading');
            setAttempt((a) => a + 1);
          }}
          style={({ pressed }) => [
            styles.retryButton,
            { backgroundColor: theme.primary },
            pressed && styles.pressed,
          ]}
        >
          <Text style={[styles.retryButtonText, { color: theme.onPrimary }]}>
            Try again
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <FlatList
      key={columns}
      style={{ backgroundColor: theme.background }}
      data={visibleServices}
      numColumns={columns}
      keyExtractor={(service) => service.id}
      refreshing={refreshing}
      onRefresh={refresh}
      columnWrapperStyle={columns > 1 ? { gap: Spacing.md } : undefined}
      ItemSeparatorComponent={() => <View style={{ height: Spacing.md }} />}
      contentContainerStyle={[
        styles.listContainer,
        { paddingBottom: Spacing.md + insets.bottom },
      ]}
      ListHeaderComponentStyle={{ marginBottom: Spacing.md }}
      ListHeaderComponent={
        <View style={styles.listHeader}>
          <View>
            <Text style={[styles.carHeading, { color: theme.text }]}>
              {selectedCar.year} {selectedCar.make} {selectedCar.model}
            </Text>
            <Text style={[styles.count, { color: theme.muted }]}>
              {visibleServices.length} of {carServices.length} services
            </Text>
          </View>

          {/* Summary Row of 3 equal-width boxes calculated with reduce */}
          <View style={styles.summaryRow}>
            <View
              style={[
                styles.summaryBox,
                { backgroundColor: theme.card, borderColor: theme.border },
              ]}
            >
              <Text style={[styles.summaryBoxValue, { color: theme.primary }]}>
                {carServices.length}
              </Text>
              <Text style={[styles.summaryBoxLabel, { color: theme.muted }]}>
                services
              </Text>
            </View>

            <View
              style={[
                styles.summaryBox,
                { backgroundColor: theme.card, borderColor: theme.border },
              ]}
            >
              <Text style={[styles.summaryBoxValue, { color: theme.primary }]}>
                {totalExpenses}
              </Text>
              <Text style={[styles.summaryBoxLabel, { color: theme.muted }]}>
                total KM
              </Text>
            </View>

            <View
              style={[
                styles.summaryBox,
                { backgroundColor: theme.card, borderColor: theme.border },
              ]}
            >
              <Text style={[styles.summaryBoxValue, { color: theme.primary }]}>
                {maxServiceCost}
              </Text>
              <Text style={[styles.summaryBoxLabel, { color: theme.muted }]}>
                max KM
              </Text>
            </View>
          </View>

          {/* Category Filter Chips */}
          <View style={styles.chipRow}>
            {CATEGORIES.map((category) => (
              <FilterChip
                key={category}
                label={category === 'all' ? 'All' : category}
                selected={filter === category}
                onPress={() => setFilter(category)}
              />
            ))}
          </View>

          {/* Sort Chips */}
          <View style={styles.chipRow}>
            <FilterChip
              label="Newest"
              selected={sortBy === 'newest'}
              onPress={() => setSortBy('newest')}
            />
            <FilterChip
              label="Oldest"
              selected={sortBy === 'oldest'}
              onPress={() => setSortBy('oldest')}
            />
            <FilterChip
              label="Highest cost"
              selected={sortBy === 'cost'}
              onPress={() => setSortBy('cost')}
            />
          </View>
        </View>
      }
      ListEmptyComponent={
        <EmptyState
          title={
            filter === 'all' ? 'No services yet' : `No ${filter} services`
          }
          message={
            filter === 'all'
              ? 'Your car services will appear here.'
              : 'Choose another category.'
          }
        />
      }
      renderItem={({ item }) => (
        <ServiceCard
          service={item}
          onPress={() => router.push(`/service/${item.id}`)}
          onLongPress={() => confirmDelete(item)}
          style={{ width: cardWidth }}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  centerState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  errorText: {
    fontSize: FontSize.title,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  retryButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.sm,
  },
  retryButtonText: {
    fontWeight: 'bold',
    fontSize: FontSize.small,
  },
  listContainer: {
    flexGrow: 1,
    padding: Spacing.md,
  },
  listHeader: {
    gap: Spacing.md,
  },
  carHeading: {
    fontSize: FontSize.title,
    fontWeight: 'bold',
  },
  count: {
    fontSize: FontSize.small,
    fontWeight: '600',
    marginTop: Spacing.xs,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  summaryBox: {
    flex: 1,
    borderRadius: Radius.md,
    borderWidth: 1,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
  },
  summaryBoxValue: {
    fontSize: FontSize.title,
    fontWeight: 'bold',
  },
  summaryBoxLabel: {
    fontSize: FontSize.small,
  },
  pressed: {
    opacity: 0.6,
  },
});
