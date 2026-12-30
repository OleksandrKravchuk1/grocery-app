import { palette } from "@/src/constants/colors";
import { useAppTheme } from "@/src/context/ThemeContext";
import { getFullName, getInitials } from "@/src/features/profile/utils/profileName";
import { HStack, Image, Text, VStack } from "@expo/ui/swift-ui";
import {
  accessibilityElement,
  background,
  font,
  foregroundStyle,
  frame,
  lineLimit,
  shapes,
} from "@expo/ui/swift-ui/modifiers";

type Props = {
  firstName: string;
  lastName: string;
  email: string;
};

export function ProfileSummaryRow({ firstName, lastName, email }: Props) {
  const { colors: theme } = useAppTheme();
  const initials = getInitials(firstName, lastName);

  return (
    <HStack spacing={14} modifiers={[accessibilityElement("combine")]}>
      <HStack modifiers={[frame({ width: 60, height: 60 }), background(theme.accent, shapes.circle())]}>
        {initials ? (
          <Text modifiers={[font({ size: 24, weight: "semibold" }), foregroundStyle(palette.white)]}>
            {initials}
          </Text>
        ) : (
          <Image systemName="person.fill" size={26} color={palette.white} />
        )}
      </HStack>

      <VStack alignment="leading" spacing={2}>
        <Text modifiers={[font({ textStyle: "title3", weight: "semibold" })]}>
          {getFullName(firstName, lastName) || "User"}
        </Text>
        <Text modifiers={[font({ textStyle: "subheadline" }), foregroundStyle(theme.muted), lineLimit(1)]}>
          {email || "No email"}
        </Text>
      </VStack>
    </HStack>
  );
}