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

## Features

- [x] List of car services (mock data)
- [x] Service card and service details components
- [x] Consistent theme and responsive styling (StyleSheet theme, responsive screen sizes, safe areas)
- [x] FlatList with empty and loading states (pull-to-refresh, category filter & sort chips, long-press delete)
- [x] Service details screen (Expo Router dynamic route `/service/[id]`, About screen, and `+not-found` handling)
- [x] Bottom tabs (`NativeTabs`: Services Log, Car Info, Summary, Settings with nested Stacks) and modal screens
- [x] Add and edit service forms with pure validation, controlled inputs, choice chips, switch, and keyboard handling
- [ ] Global state for selected car and service records
- [ ] Local persistence on device
- [ ] Camera / image picker for service receipts
- [ ] Supabase authentication (login/register) and cloud storage
