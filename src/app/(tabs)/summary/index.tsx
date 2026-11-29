import { Link, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { getSelectedCar } from '@/data/selected-car';
import { services } from '@/data/services';
import { useTheme } from '@/hooks/use-theme';
import type { Car, ServiceCategory } from '@/types';
import { formatDate } from '@/utils/format';

const CATEGORIES: ServiceCategory[] = [
  'maintenance',
  'repair',
  'inspection',
  'tires',
];

export default function SummaryScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [selectedCar, setSelectedCar] = useState<Car>(() => getSelectedCar());

  useFocusEffect(
    useCallback(() => {
      setSelectedCar(getSelectedCar());
    }, [])
  );

  const carServices = services.filter((item) => item.carId === selectedCar.id);
  const totalExpenses = carServices.reduce((sum, item) => sum + item.costBam, 0);
  const averageCost =
    carServices.length > 0 ? Math.round(totalExpenses / carServices.length) : 0;

  const highestCostService = carServices.reduce<
    (typeof carServices)[number] | undefined
  >(
    (highest, item) =>
      !highest || item.costBam > highest.costBam ? item : highest,
    undefined
  );

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={[
        styles.container,
        { paddingBottom: Spacing.lg + insets.bottom },
      ]}
    >
      <View style={styles.maxWidthBox}>
        <Text style={[styles.carSubtitle, { color: theme.muted }]}>
          {selectedCar.year} {selectedCar.make} {selectedCar.model}
        </Text>

        <View
          style={[styles.highlightCard, { backgroundColor: theme.primary }]}
        >
          <Text style={[styles.highlightLabel, { color: theme.onPrimary }]}>
            Total Maintenance Expenses
          </Text>
          <Text style={[styles.highlightValue, { color: theme.onPrimary }]}>
            {totalExpenses} KM
          </Text>
        </View>

        <View style={styles.statsRow}>
          <View
            style={[
              styles.statBox,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.statValue, { color: theme.primary }]}>
              {carServices.length}
            </Text>
            <Text style={[styles.statLabel, { color: theme.muted }]}>
              services
            </Text>
          </View>

          <View
            style={[
              styles.statBox,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.statValue, { color: theme.primary }]}>
              {averageCost} KM
            </Text>
            <Text style={[styles.statLabel, { color: theme.muted }]}>
              average
            </Text>
          </View>

          <View
            style={[
              styles.statBox,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.statValue, { color: theme.primary }]}>
              {highestCostService?.costBam ?? 0} KM
            </Text>
            <Text style={[styles.statLabel, { color: theme.muted }]}>
              highest
            </Text>
          </View>
        </View>

        <View
          style={[
            styles.card,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Expenses by Category
          </Text>
          {CATEGORIES.map((category, index) => {
            const categoryTotal = carServices
              .filter((item) => item.category === category)
              .reduce((sum, item) => sum + item.costBam, 0);
            const isLast = index === CATEGORIES.length - 1;
            return (
              <View
                key={category}
                style={[
                  isLast ? styles.rowLast : styles.row,
                  !isLast && { borderBottomColor: theme.border },
                ]}
              >
                <Text style={[styles.rowLabel, { color: theme.muted }]}>
                  {category}
                </Text>
                <Text style={[styles.rowValue, { color: theme.text }]}>
                  {categoryTotal} KM
                </Text>
              </View>
            );
          })}
        </View>

        {highestCostService ? (
          <View
            style={[
              styles.card,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Highest Cost Service
            </Text>
            <Text style={[styles.featuredTitle, { color: theme.text }]}>
              {highestCostService.title}
            </Text>
            <Text style={[styles.featuredMeta, { color: theme.muted }]}>
              {formatDate(highestCostService.date)} · {highestCostService.shop}{' '}
              · {highestCostService.costBam} KM
            </Text>
            <Link
              href={`/service/${highestCostService.id}`}
              style={[styles.link, { color: theme.primary }]}
            >
              Open service →
            </Link>
          </View>
        ) : null}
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
  carSubtitle: {
    fontSize: FontSize.small,
    fontWeight: '600',
  },
  highlightCard: {
    borderRadius: Radius.md,
    padding: Spacing.md,
    gap: Spacing.xs,
  },
  highlightLabel: {
    fontSize: FontSize.small,
  },
  highlightValue: {
    fontSize: FontSize.hero,
    fontWeight: 'bold',
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  statBox: {
    flex: 1,
    borderRadius: Radius.md,
    borderWidth: 1,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xs,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
  },
  statValue: {
    fontSize: FontSize.title,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  statLabel: {
    fontSize: FontSize.small,
    textAlign: 'center',
  },
  card: {
    borderRadius: Radius.md,
    borderWidth: 1,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  sectionTitle: {
    fontSize: FontSize.title,
    fontWeight: 'bold',
  },
  featuredTitle: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
  featuredMeta: {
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
    textTransform: 'capitalize',
  },
  rowValue: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
});
