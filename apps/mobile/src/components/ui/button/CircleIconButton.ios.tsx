import { useAppTheme } from "@/src/context/ThemeContext";
import { SUPPORTS_GLASS } from "@/src/lib/glassButton";
import { Button, Host, Image } from "@expo/ui/swift-ui";
import {
  accessibilityHint,
  accessibilityLabel,
  background,
  buttonStyle,
  contentShape,
  frame,
  glassEffect,
  shapes,
} from "@expo/ui/swift-ui/modifiers";
import type { ComponentProps } from "react";
import type { StyleProp, ViewStyle } from "react-native";

type Props = {
  systemName: ComponentProps<typeof Image>["systemName"];
  size: number;
  iconSize: number;
  color?: string;
  label: string;
  hint?: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
};

/** A round button with an icon: Liquid Glass on iOS 26, a plain circle on older versions. */
export function CircleIconButton({ systemName, size, iconSize, color, label, hint, onPress, style }: Props) {
  const { colors: theme, isDark } = useAppTheme();

  return (
    <Host style={[{ width: size, height: size }, style]} colorScheme={isDark ? "dark" : "light"}>
      <Button
        onPress={onPress}
        modifiers={[
          buttonStyle("plain"),
          accessibilityLabel(label),
          ...(hint ? [accessibilityHint(hint)] : []),
        ]}
      >
        <Image
          systemName={systemName}
          size={iconSize}
          color={color ?? theme.text}
          modifiers={[
            frame({ width: size, height: size }),
            contentShape(shapes.circle()),
            SUPPORTS_GLASS
              ? glassEffect({ glass: { variant: "regular", interactive: true }, shape: "circle" })
              : background(theme.button, shapes.circle()),
          ]}
        />
      </Button>
    </Host>
  );
}
