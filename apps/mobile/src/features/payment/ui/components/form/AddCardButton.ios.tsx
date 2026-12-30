import { useAppTheme } from "@/src/context/ThemeContext";
import { AddCardForm } from "@/src/features/payment/ui/components/form/AddCardForm.ios";
import { BottomSheet, Button, Group } from "@expo/ui/swift-ui";
import { presentationDetents, presentationDragIndicator, tint } from "@expo/ui/swift-ui/modifiers";
import { useState } from "react";

export function AddCardButton() {
  const { colors: theme } = useAppTheme();
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <BottomSheet
      isPresented={isOpen}
      onIsPresentedChange={setIsOpen}
      anchor={<Button label="Add New Card" systemImage="plus" onPress={() => setIsOpen(true)} />}
    >
      <Group
        modifiers={[
          presentationDetents(["large"]),
          presentationDragIndicator("visible"),
          tint(theme.accent),
        ]}
      >
        <AddCardForm onSaved={close} onCancel={close} />
      </Group>
    </BottomSheet>
  );
}
