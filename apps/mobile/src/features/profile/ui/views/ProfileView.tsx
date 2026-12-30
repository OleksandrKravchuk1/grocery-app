import { palette } from "@/src/constants/colors";
import { useAppTheme } from "@/src/context/ThemeContext";
import { PROFILE_MENU } from "@/src/features/profile/constants/profileConstants";
import { useProfileOverview } from "@/src/features/profile/hooks/useProfileOverview";
import { ProfileHeader } from "@/src/features/profile/ui/components/header/ProfileHeader";
import { ProfileMenuItem } from "@/src/features/profile/ui/components/menu/ProfileMenuItem";
import { ProfileStats } from "@/src/features/profile/ui/components/stats/ProfileStats";
import { router } from "expo-router";
import { Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function ProfileView() {
  const { colors: theme } = useAppTheme();
  const insets = useSafeAreaInsets();
  const { firstName, lastName, email, ordersCount, favouritesCount, totalSpent, confirmSignOut } =
    useProfileOverview();

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.screen }]}
      contentContainerStyle={[
        styles.content,
        { paddingTop: Platform.OS === "android" ? insets.top + 56 : 0, paddingBottom: Platform.OS === "android" ? insets.bottom + 24 : 24 },
      ]}
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
      accessibilityLabel="Profile"
      accessibilityHint="View your profile information, statistics, and account actions"
    >
      <ProfileHeader firstName={firstName} lastName={lastName} email={email} />

      <ProfileStats
        ordersCount={ordersCount}
        favouritesCount={favouritesCount}
        totalSpent={totalSpent}
      />

      {/* Menu Actions */}
      <View style={[styles.menuCard, { backgroundColor: theme.card, ...cardShadow }]}>
        <Text style={[styles.menuTitle, { color: theme.text }]} accessibilityRole="header">
          Account
        </Text>

        {PROFILE_MENU.map((item) => (
          <ProfileMenuItem
            key={item.label}
            icon={item.icon}
            label={item.label}
            onPress={() => router.push(item.href)}
          />
        ))}
      </View>

      {/* Sign Out */}
      <View style={[styles.menuCard, { backgroundColor: theme.card, ...cardShadow, marginTop: 12 }]}>
        <ProfileMenuItem
          icon="log-out-outline"
          label="Sign out"
          onPress={confirmSignOut}
          danger
          showChevron={false}
        />
      </View>
    </ScrollView>
  );
}

const cardShadow = Platform.select({
  ios: {
    shadowColor: palette.black,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
  },
  android: {
    elevation: 3,
  },
  default: {},
}) as object;

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 0,
  },
  menuCard: {
    marginHorizontal: 16,
    borderRadius: 16,
    overflow: "hidden",
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: "600",
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 4,
  },
});
