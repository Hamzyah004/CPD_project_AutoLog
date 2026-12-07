import type { Car, ServiceCategory, ServiceLog } from '@/types';
import { formatDate } from '@/utils/format';

export type ServiceFormValues = {
  title: string;
  shop: string;
  date: string; // European DD.MM.YYYY in the form
  mileage: string; // converted to number on save
  cost: string; // converted to number on save
  category: ServiceCategory | null;
  hasNotes: boolean;
  notes: string;
};

export type ServiceFormErrors = Partial<
  Record<keyof ServiceFormValues, string>
>;

/** Returns the phone's local date in DD.MM.YYYY format. */
export function today(): string {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = now.getFullYear();
  return `${day}.${month}.${year}`;
}

/**
 * Parses a DD.MM.YYYY date string, verifies it is a real calendar date
 * (e.g. rejects 30.02.2026), and returns ISO YYYY-MM-DD for comparison & sorting.
 */
export function toIsoDate(text: string): string | null {
  const match = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(text.trim());
  if (!match) return null;
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function isRealDate(text: string): boolean {
  return toIsoDate(text) !== null;
}

/** Accepts both '11,5' (European/BiH comma) and '11.5'. */
export function parseDecimal(text: string): number {
  return Number(text.trim().replace(',', '.'));
}

export function emptyServiceForm(todayDate = today()): ServiceFormValues {
  return {
    title: '',
    shop: '',
    date: todayDate,
    mileage: '',
    cost: '',
    category: null,
    hasNotes: false,
    notes: '',
  };
}

export function toFormValues(service: ServiceLog): ServiceFormValues {
  return {
    title: service.title,
    shop: service.shop,
    date: formatDate(service.date),
    mileage: String(service.mileageKm),
    cost: String(service.costBam),
    category: service.category,
    hasNotes: Boolean(service.notes),
    notes: service.notes ?? '',
  };
}

/** Pure validation function: returns an object with one message per invalid field. */
export function validateService(
  values: ServiceFormValues,
  todayDate = today()
): ServiceFormErrors {
  const errors: ServiceFormErrors = {};
  const title = values.title.trim();
  const shop = values.shop.trim();
  const isoDate = toIsoDate(values.date);
  const todayIso = toIsoDate(todayDate);
  const mileage = parseDecimal(values.mileage);
  const cost = parseDecimal(values.cost);

  if (!title) errors.title = 'Enter a service title.';
  else if (title.length > 60) errors.title = 'Use at most 60 characters.';

  if (!shop) errors.shop = 'Enter the service shop.';
  else if (shop.length > 60) errors.shop = 'Use at most 60 characters.';

  if (!isoDate) errors.date = 'Use the format DD.MM.YYYY.';
  else if (todayIso && isoDate > todayIso)
    errors.date = 'The date cannot be in the future.';

  if (!values.mileage.trim()) errors.mileage = 'Enter the mileage.';
  else if (Number.isNaN(mileage) || mileage <= 0)
    errors.mileage = 'Enter a number above 0.';

  if (!values.cost.trim()) errors.cost = 'Enter the cost.';
  else if (Number.isNaN(cost) || cost <= 0)
    errors.cost = 'Enter a number above 0.';

  if (!values.category) errors.category = 'Choose a category.';

  if (values.hasNotes && values.notes.trim().length > 500) {
    errors.notes = 'Use at most 500 characters.';
  }

  return errors;
}

export function toServiceData(
  values: ServiceFormValues,
  car: Car
): Omit<ServiceLog, 'id' | 'photoUrl'> {
  const notes = values.notes.trim();
  return {
    carId: car.id,
    car: `${car.year} ${car.make} ${car.model}`,
    title: values.title.trim(),
    shop: values.shop.trim(),
    date: toIsoDate(values.date) ?? values.date.trim(),
    mileageKm: Math.round(parseDecimal(values.mileage)),
    costBam: parseDecimal(values.cost),
    category: values.category!, // validated by validateService before saving
    notes: values.hasNotes && notes ? notes : undefined,
  };
}
