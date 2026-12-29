import { useAppTheme } from "@/src/context/ThemeContext";
import { SearchFiltersSheetForm } from "@/src/features/search/ui/views/SearchFiltersSheetForm.ios";
import { BottomSheet, Button, Group, Host } from "@expo/ui/swift-ui";
import { buttonStyle, presentationDetents, presentationDragIndicator, tint } from "@expo/ui/swift-ui/modifiers";
import { useState } from "react";

export function SearchFiltersButton() {
  const { colors: theme, isDark } = useAppTheme();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Host matchContents colorScheme={isDark ? "dark" : "light"} seedColor={theme.accent}>
      <BottomSheet
        isPresented={isOpen}
        onIsPresentedChange={setIsOpen}
        anchor={
          <Button
            label="Filters"
            systemImage="line.3.horizontal.decrease.circle"
            onPress={() => setIsOpen(true)}
            modifiers={[buttonStyle("bordered")]}
          />
        }
      >
        <Group
          modifiers={[
            presentationDetents([{ fraction: 0.8 }, "large"]),
            presentationDragIndicator("visible"),
            tint(theme.accent),
          ]}
        >
          <SearchFiltersSheetForm onApplied={() => setIsOpen(false)} />
        </Group>
      </BottomSheet>
    </Host>
  );
}
