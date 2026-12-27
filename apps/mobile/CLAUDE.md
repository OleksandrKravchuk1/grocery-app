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

The code is organized by feature. Everything that belongs to one feature lives in `src/features/<feature>/`:

| Folder | Contents |
| --- | --- |
| `api` | HTTP calls through `src/api/client.ts`, nothing else |
| `services` | Logic on top of `api`: mapping, calculations, multi-step operations |
| `hooks` | React Query queries and mutations, screen logic |
| `components` | Screens (`CartScreen.tsx`) and the parts they are made of |
| `context`, `schemas`, `types`, `constants`, `utilities` | Only when the feature needs them |

- Create only the folders a feature needs.
- A route file in `app/` only reads its params and renders a screen from `features/<feature>/components`, like `app/(tabs)/favourite/index.tsx`. Some older routes (search, checkout, product) still hold the whole screen; do not copy them.
- Components get data from hooks and do not call `api` themselves.
- Move code to the shared `src/components`, `src/hooks` or `src/utilities` once a second feature needs it.

## Native UI on iOS

Build new iOS interface elements with SwiftUI components from `@expo/ui/swift-ui`, so that they look and behave like the system: buttons, menus, pickers, toggles, sheets, forms, settings-style lists.

- The package is not installed yet. Before the first use, run `pnpm exec expo install @expo/ui`.
- Wrap SwiftUI components in `Host`. Style them with modifiers from `@expo/ui/swift-ui/modifiers`, not with `StyleSheet`.
- `@expo/ui/swift-ui` works only on iOS. Put that version in `Component.ios.tsx` and the Android version in `Component.tsx`, with the same props. Keep data and logic in a shared hook.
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
