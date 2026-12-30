# CLAUDE.md

Rules for `apps/mobile`. The root `CLAUDE.md` covers the monorepo, the API contracts and the general client structure.

## Stack

The app targets phones: iOS and Android.

| Area | Used |
| --- | --- |
| Core | Expo SDK 58, React Native 0.88, React 19.3 with the React Compiler, TypeScript 6 |
| Navigation | Expo Router with typed routes; native tabs on iOS, JavaScript tabs on Android |
| Native iOS UI | `@expo/ui/swift-ui` (see "Native UI on iOS") |
| Server state | React Query |
| Client state | React Context, saved in AsyncStorage (cart, theme) |
| Forms | TanStack Form with Zod |
| Network | axios to the Nest API, Supabase for auth |
| Animations | Reanimated |
| Maps and location | `react-native-maps`, `expo-location` |
| Payments | Stripe PaymentSheet (`@stripe/stripe-react-native`) |
| Icons | `SymbolView` from `expo-symbols` (see "Icons"); older code uses `@expo/vector-icons` |
| Styling | `StyleSheet` with colors from `useAppTheme()` |

## Architecture

```
app/              # routes only (Expo Router): (tabs), (modals); outside src
src/
  api/            # client.ts, the shared axios instance
  lib/            # logic and clients without React: supabase.ts, formatting, dates
  features/       # auth, cart, order, product, search, ...; see "Inside a feature"
  components/
    ui/           # basic elements: buttons, chip, separator
    form/         # form fields: text input, field with an error message
    feedback/     # states: loading, error, empty, offline banner
  constants/      # values shared by several features, and the theme (colors.ts)
  context/        # app-wide context without domain logic: ThemeContext
  hooks/          # shared hooks without domain logic: useInsets, animations/
  types/          # types shared by several features
  assets/         # images
```

This is the target structure for all new code. Older files are still in other places:

| Now | Belongs in |
| --- | --- |
| `components/ui/view/`, `components/ui/OfflineBanner.tsx` | `components/feedback/` |
| `components/ui/row/InputRow.tsx` | `components/form/` |
| `src/utilities/` | `src/lib/` |
| `context/LocationContext.tsx` | `hooks/` of the `location` feature |
| `constants/banners.ts` | `constants/` of the `banners` feature |

Do not add new files to the old places. Move an old file only when the task asks for it, and update every import in the same change.

### Inside a feature

Everything that belongs to one feature lives in `src/features/<feature>/`, sorted by role:

```
features/<feature>/
  ui/
    views/        # content of a screen, one per route or sheet: SearchView.tsx; a route in app/ renders it
    components/   # building blocks for the views, one per file: SearchFiltersButton.tsx;
                  #   when there are many, subfolders by part of the UI: list/, filter/, form/
  hooks/          # one per file: React Query reads and mutations (useProductPages.ts), form logic,
                  #   shared state with its context and provider (useSearchFilters.tsx)
  api/            # HTTP calls through src/api/client.ts, nothing else; one file per entity
  services/       # logic on top of api: multi-step operations, Supabase and Stripe calls
  schemas/        # Zod schemas
  constants/      # feature constants and form defaults: searchConstants.ts
  utils/          # pure logic without React and requests: searchFilters.ts
  types/          # feature types: searchTypes.ts
```

`features/search` follows this layout; use it as the example. Other features still have `components/` (now `ui/views/` and `ui/components/`), `utilities/` (now `utils/`) and `context/` (now `hooks/`). Put new files in the new folders; move the old ones only when the task asks for it.

- A file name says what the file is about and its role: `searchConstants.ts`, not `constants.ts`. Components are in PascalCase, everything else in camelCase.
- Create a folder when its first file appears.
- A route file in `app/` only reads its params and renders a view from `features/<feature>/ui/views`, like `app/(tabs)/search/index.tsx`. Some older routes (checkout, product) still hold the whole screen; do not copy them.
- Components get data from hooks and do not call `api` themselves.
- Give each component one job. For example, a button that opens a sheet and the form inside that sheet are two files.
- When a folder has more than about five files, split it by part of the screen: `ui/components/header/`, `menu/`, `form/`. A single file stays in the folder without a subfolder.
- Move code to the shared `src/components`, `src/hooks` or `src/lib` once a second feature needs it.

## Native UI on iOS

Build new iOS interface elements with SwiftUI components from `@expo/ui/swift-ui`, so that they look and behave like the system: buttons, menus, pickers, toggles, sheets, forms, settings-style lists.

- Wrap SwiftUI components in `Host`. Style them with modifiers from `@expo/ui/swift-ui/modifiers`, not with `StyleSheet`.
- `@expo/ui/swift-ui` works only on iOS. Put that version in `Component.ios.tsx` and the Android version in `Component.tsx`, with the same props. Keep data and logic in a shared hook.
- A pair has the same base name and the same exported name, for example `ProfileHeader.tsx` and `ProfileHeader.ios.tsx`. TypeScript checks only the `.tsx` file, and the bundle builds even when the `.ios` file exports a different name; the screen then crashes on the phone with "Element type is invalid". Compare the two names yourself.
- A component with no Android counterpart is `Component.ios.tsx` as well. Import it with the explicit `.ios` suffix, so that the import resolves on iOS only.
- Keep both files of a pair in the same folder. Name the folder after the part of the screen they show, such as `header/`, `menu/` or `form/`.
- Use `glassEffect` only with a fallback: it needs iOS 26.
- Keep product grids and other long lists on `FlatList`.
- Convert an existing screen only when the task asks for it.

## Icons

Use `SymbolView` from `expo-symbols` for every new icon. It draws SF Symbols on iOS and Material Symbols on Android:

```tsx
<SymbolView name={{ ios: "cart.fill", android: "shopping_cart" }} size={24} tintColor={theme.text} />
```

- Always pass both names. A plain string is an SF Symbol and shows nothing on Android.
- Take `tintColor` from `useAppTheme()`.
- Do not add new `@expo/vector-icons` imports. Replace old ones only in the component you are already changing.
- Two places have their own icon component: `NativeTabs.Trigger.Icon` in the iOS tab bar, and `Image` with `systemName` inside a SwiftUI `Host`.

## Checks

Run from `apps/mobile`:

```bash
pnpm typecheck
pnpm exec eslint <changed files>    # the whole app has old lint errors; do not add new ones
pnpm exec expo export --platform ios --output-dir <temp dir>    # after changing routes or layouts
```

There are no tests, and iOS cannot be run on Windows. If a visual change was not seen on a device, say so and list what to check.

## Expo

- The app is on Expo SDK 58. Read the docs for that version before using an Expo API: names and import paths change between SDKs.
- Import navigation code from `expo-router` or `expo-router/react-navigation`, not from `@react-navigation/*`.
- Add packages with `pnpm exec expo install <package>`, which picks the version that fits the SDK.

## Environment

- `EXPO_PUBLIC_*` values are built into the bundle. After changing `.env`, restart with `pnpm exec expo start --clear`.
- Never give a secret the `EXPO_PUBLIC_` prefix: anyone with the app can read it.
- `EXPO_PUBLIC_API_URL` must be the computer's LAN address for a physical phone. `10.0.2.2` works only in the Android emulator.

## Tabs

- iOS uses native tabs (`app/(tabs)/_layout.ios.tsx`). Android and web use JavaScript tabs (`app/(tabs)/_layout.tsx`). Add, rename or remove a tab in both files.
- Import `NativeTabs` from `expo-router/native-tabs`, not from `unstable-native-tabs`.
- Keep `disableAutomaticContentInsets` on every native tab. Some screens set their top padding by hand, and automatic insets would add the header height twice.
- Keep the search tab last on iOS.
- Native tabs mount every tab screen at launch, so requests in a tab's root screen start right away.

## Screen insets

The headers are transparent, and on iOS the tab bar floats over the content. Each screen has to leave room for both.

- Scroll view with `contentInsetAdjustmentBehavior="automatic"`: iOS handles the top and the bottom. Add `insets.top + 56` and `insets.bottom` on Android only.
- Any other screen: set the top padding by hand and add `tabBarInset` from `useInsets()` to the bottom padding. It is 0 on Android and web.
- Do not combine both ways on iOS, or the space doubles.

## Headers

Wrap every `headerBlurEffect` value in `legacyHeaderBlur()` (`src/utilities/headerBlur.ts`). iOS 26 adds its own blur, and the two together hide the title.

## Components

- Call all hooks before any early `return`, including the loading and error returns.
- Give interactive elements an `accessibilityRole` and an `accessibilityLabel`, as the existing components do.
