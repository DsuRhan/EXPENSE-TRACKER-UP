# Frontend Navigation Audit

## Summary

This audit documents the current navigation structure for the React Native app in `src/`. The active root navigator is `src/navigation/AppNavigator.tsx`, which chooses between authentication flow and main app flow based on auth state.

## Navigator Inventory

### 1. Root Navigator

- `src/navigation/AppNavigator.tsx`
  - Root `NavigationContainer`
  - Authenticated: `MainTabNavigator`
  - Not authenticated: `AuthNavigator`

### 2. Authentication Navigator

- `src/navigation/AuthNavigator.tsx`
  - `Login`
  - `Register`
  - `Otp`
  - `ForgotPassword`

### 3. Main Tab Navigator

- `src/navigation/MainTabNavigator.tsx`
  - `Home` -> `DashboardScreenWrapper`
  - `Transactions` -> `TransactionsScreen`
  - `Add` -> `AddTransactionScreen`
  - `Wallets` -> `WalletsScreen`
  - `Profile` -> `ProfileStackNavigator`

### 4. Nested Stack Navigators

- `src/screens/main/DashboardScreenWrapper.tsx`

  - `Dashboard`
  - `TransactionList`
  - `TransactionDetail`
  - `AIChat`

- `src/screens/main/TransactionsScreen.tsx`

  - `TransactionList`
  - `TransactionDetail`

- `src/screens/main/WalletsScreen.tsx`

  - `WalletList`
  - `WalletDetail`
  - `WalletForm`

- `src/screens/main/ProfileStackNavigator.tsx`

  - `ProfileMain`
  - `ActivityLog` -> `ActivityStackNavigator`
  - `Budget`
  - `BudgetForm`
  - `BudgetDetail`
  - `EditProfile`
  - `Language`
  - `Logout`
  - `Security`
  - `ChangePassword`
  - `Settings`

- `src/screens/activity/ActivityStackNavigator.tsx`
  - `ActivityLog`
  - `ActivityDetail`

## Mapping of Current Navigation

App.tsx
└── `src/navigation/AppNavigator.tsx`
├── `AuthNavigator`
│ ├── `Login`
│ ├── `Register`
│ ├── `Otp`
│ └── `ForgotPassword`
└── `MainTabNavigator`
├── Home -> `DashboardScreenWrapper`
│ ├── `Dashboard`
│ ├── `TransactionList`
│ ├── `TransactionDetail`
│ └── `AIChat`
├── Transactions -> `TransactionsScreen`
│ ├── `TransactionList`
│ └── `TransactionDetail`
├── Add -> `AddTransactionScreen`
├── Wallets -> `WalletsScreen`
│ ├── `WalletList`
│ ├── `WalletDetail`
│ └── `WalletForm`
└── Profile -> `ProfileStackNavigator`
├── `ProfileMain`
├── `ActivityLog` -> `ActivityStackNavigator`
│ ├── `ActivityLog`
│ └── `ActivityDetail`
├── `Budget`
├── `BudgetForm`
├── `BudgetDetail`
├── `EditProfile`
├── `Language`
├── `Logout`
├── `Security`
├── `ChangePassword`
└── `Settings`

## Duplicate Screens / Routes

- `TransactionList` and `TransactionDetail` appear in both:

  - `DashboardScreenWrapper`
  - `TransactionsScreen`
    This is an intentional duplicate access path, but it is the same screen names in two separate stacks.

- `ActivityLog` appears twice in the route hierarchy:

  - as a `ProfileStackNavigator` route that loads `ActivityStackNavigator`
  - inside `ActivityStackNavigator` itself.
    This creates nested behavior rather than two distinct active routes.

- `BudgetForm` and `BudgetDetail` are defined in both:
  - `ProfileStackNavigator`
  - `BudgetScreenWrapper`
    But `BudgetScreenWrapper` is not referenced from active navigation, making the duplicate inactive.

## Unused / Stale Navigator Files

- `src/navigation/AppNavigation.tsx`

  - Duplicate root navigator file.
  - Not referenced anywhere in the codebase.
  - Contains only a `Dashboard` stack that is not part of the active flow.

- `src/screens/main/AddTransactionScreen.tsx`

  - Exports `AddTransactionStack`, but the active `MainTabNavigator` points directly to `AddTransactionScreen` component.
  - The stack wrapper is currently unused.

- `src/screens/main/BudgetScreenWrapper.tsx`
  - Defines a budget stack navigator with `BudgetList`, `BudgetForm`, and `BudgetDetail`.
  - Not referenced by `MainTabNavigator` or any other active navigation path.

## Unused / Stale Route Names

- `Notifications` and `HelpFAQ`

  - Present in `ProfileStackParamList` in `src/screens/main/ProfileStackNavigator.tsx`
  - No matching `<Stack.Screen>` definitions exist.
  - No navigation calls were found targeting these route names.

- `AddTransaction` route name exists only in `src/screens/main/AddTransactionScreen.tsx` stack type, but not in active tab navigation.

## Conclusions

1. The currently active navigation flow is:

   - `AppNavigator` → `AuthNavigator` or `MainTabNavigator`
   - Active main tabs: Home, Transactions, Add, Wallets, Profile
   - Nested stacks: Dashboard stack, Transactions stack, Wallets stack, Profile stack, Activity stack

2. There is a stale duplicate root navigator file:

   - `src/navigation/AppNavigation.tsx`
   - This should be cleaned up or renamed to avoid confusion.

3. There are two unused navigator wrapper files:

   - `src/screens/main/AddTransactionScreen.tsx` (`AddTransactionStack` unused)
   - `src/screens/main/BudgetScreenWrapper.tsx`

4. There are stale route names in `ProfileStackParamList`:

   - `Notifications`
   - `HelpFAQ`
     These should be removed or implemented.

5. The main mapping is documented above and represents the current active route structure.

## Recommendation

- Remove or archive unused navigator files to simplify the codebase.
- Keep the active route names in sync with `ProfileStackParamList`.
- Optionally refactor duplicate transaction routes if a single shared stack is desired.
