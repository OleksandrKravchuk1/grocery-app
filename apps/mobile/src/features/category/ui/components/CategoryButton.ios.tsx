import { useAppTheme } from "@/src/context/ThemeContext";
import type { CategoryButtonProps } from "@/src/features/category/types/categoryTypes";
import { SUPPORTS_GLASS } from "@/src/lib/glassButton";
import { Button, Host, Text } from "@expo/ui/swift-ui";
import {
  accessibilityLabel,
  background,
  buttonStyle,
  contentShape,
  font,
  frame,
  glassEffect,
  shapes,
} from "@expo/ui/swift-ui/modifiers";

const SIZE = 72;

export function CategoryButton({ category, onPress }: CategoryButtonProps) {
  const { colors: theme, isDark } = useAppTheme();

  return (
    <Host style={{ width: SIZE, height: SIZE }} colorScheme={isDark ? "dark" : "light"}>
      <Button onPress={onPress} modifiers={[buttonStyle("plain"), accessibilityLabel(category.name)]}>
        {/* The glass is on the label and not in the button style, which adds its own padding. */}
        <Text
          modifiers={[
            font({ size: 28 }),
            frame({ width: SIZE, height: SIZE }),
            contentShape(shapes.circle()),
            SUPPORTS_GLASS
              ? glassEffect({ glass: { variant: "regular", interactive: true }, shape: "circle" })
              : background(theme.imageContainer, shapes.circle()),
          ]}
        >
          {category.icon}
        </Text>
      </Button>
    </Host>
  );
}
