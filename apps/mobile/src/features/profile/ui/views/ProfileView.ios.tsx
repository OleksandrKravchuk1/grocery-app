import { useAppTheme } from "@/src/context/ThemeContext";
import { PROFILE_MENU } from "@/src/features/profile/constants/profileConstants";
import { useProfileOverview } from "@/src/features/profile/hooks/useProfileOverview";
import { ProfileMenuItem } from "@/src/features/profile/ui/components/menu/ProfileMenuItem.ios";
import { ProfileHeader } from "@/src/features/profile/ui/components/header/ProfileHeader.ios";
import { Button, Form, Host, LabeledContent, Section, Text } from "@expo/ui/swift-ui";
import { router } from "expo-router";

export function ProfileView() {
  const { colors: theme, isDark } = useAppTheme();
  const { firstName, lastName, email, ordersCount, favouritesCount, totalSpent, confirmSignOut } =
    useProfileOverview();

  return (
    <Host style={{ flex: 1 }} colorScheme={isDark ? "dark" : "light"} seedColor={theme.accent}>
      <Form>
        <Section>
          <ProfileHeader firstName={firstName} lastName={lastName} email={email} />
        </Section>

        <Section title="Activity">
          <LabeledContent label="Orders">
            <Text>{ordersCount.toString()}</Text>
          </LabeledContent>
          <LabeledContent label="Favourites">
            <Text>{favouritesCount.toString()}</Text>
          </LabeledContent>
          <LabeledContent label="Spent">
            <Text>{`$${totalSpent.toFixed(0)}`}</Text>
          </LabeledContent>
        </Section>

        <Section title="Account">
          {PROFILE_MENU.map((item) => (
            <ProfileMenuItem
              key={item.label}
              label={item.label}
              symbol={item.symbol}
              onPress={() => router.push(item.href)}
            />
          ))}
        </Section>

        <Section>
          <Button role="destructive" label="Sign out" onPress={confirmSignOut} />
        </Section>
      </Form>
    </Host>
  );
}