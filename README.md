# AutoLog

AutoLog is a personal car service and maintenance log app for tracking vehicle repairs, oil changes, tire replacements, and technical inspections. It helps car owners organize service history, attach receipt photos, and monitor total maintenance expenses.

## Run the project

```bash
npm install
npx expo start
```

## Service Form Plan

| Field | Input | Keyboard | Validation Rule |
| :--- | :--- | :--- | :--- |
| Service title | Text (`FormField`) | `default` (`sentences`) | Required after trimming; at most 60 characters |
| Service shop | Text (`FormField`) | `default` (`words`) | Required after trimming; at most 60 characters |
| Date | Text (`FormField`, `DD.MM.YYYY`, defaults to today) | `numbers-and-punctuation` | Must be a real calendar date in `DD.MM.YYYY` format and not in the future |
| Mileage (km) | Number (`FormField`) | `number-pad` | Required; number above `0` |
| Cost (KM) | Number (`FormField`) | `decimal-pad` | Required; number above `0` (accepts both `,` and `.` as decimal separator) |
| Category | Choice chips (`FilterChip`) | — | Required; one of `maintenance`, `repair`, `inspection`, `tires` (starts unselected) |
| Add notes / Notes | `Switch` + multiline `FormField` | `default` | Optional; shown only when switch is on; at most 500 characters |

## State Map

| State | Who needs it | Where it lives |
| :--- | :--- | :--- |
| Selected category filter (`filter`) & sort order (`sortBy`) | Only Services Log list | Local `useState` in `src/app/(tabs)/(services)/index.tsx` |
| Pull-to-refresh spinner (`refreshing`) | Only Services Log list | Local `useState` in `src/app/(tabs)/(services)/index.tsx` |
| Form values, `showErrors`, `saving`, `saveError` | Only the form | Local `useState` in `src/components/ServiceForm.tsx` |
| Sign-in / Register mode toggle (`isRegistering`) | Only Login screen | Local `useState` in `src/app/login.tsx` |
| Car service records (`services`) & loading `status` | Services Log, Details, Car Info, Summary, Create & Edit modals | Global Zustand store (`src/store/services-store.ts`) |
| Selected vehicle (`selectedCarId`) & launch login flag | Select Car, Tabs layout, Services Log, Car Info, Summary, Create modal | Global Zustand store (`src/store/services-store.ts`) |
| Light or dark mode | Every screen | The device, read with `useColorScheme` (`useTheme`) |

> **Why object selectors fail in Zustand:** A selector such as `(s) => ({ services: s.services, status: s.status })` returns a brand-new object reference on every call, so Zustand's `Object.is` check always sees a change and triggers an endless re-render loop (`"Maximum update depth exceeded"`); selecting one value per selector (or wrapping the object selector in `useShallow`) avoids this.

## Features

- [x] List of car services (mock data)
- [x] Service card and service details components
- [x] Consistent theme and responsive styling (StyleSheet theme, responsive screen sizes, safe areas)
- [x] FlatList with empty and loading states (pull-to-refresh, category filter & sort chips, long-press delete)
- [x] Service details screen (Expo Router dynamic route `/service/[id]`, About screen, and `+not-found` handling)
- [x] Bottom tabs (`NativeTabs`: Services Log, Car Info, Summary, Settings with nested Stacks) and modal screens
- [x] Add and edit service forms with pure validation, controlled inputs, choice chips, switch, and keyboard handling
- [x] Global state for selected car and service records (Zustand store with single-value selectors and immutable async actions)
- [ ] Local persistence on device
- [ ] Camera / image picker for service receipts
- [ ] Supabase authentication (login/register) and cloud storage
