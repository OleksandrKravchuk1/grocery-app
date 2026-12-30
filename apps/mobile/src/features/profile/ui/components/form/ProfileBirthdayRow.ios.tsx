import { useAppTheme } from "@/src/context/ThemeContext";
import { getBirthdayRange, toBirthdayDate, toBirthdayValue } from "@/src/features/profile/utils/birthday";
import { Button, ConfirmationDialog, DatePicker, Text } from "@expo/ui/swift-ui";
import { font, foregroundStyle } from "@expo/ui/swift-ui/modifiers";
import { useState } from "react";

type Props = {
  value: string;
  error?: string;
  onChange: (value: string) => void;
};

export function ProfileBirthdayRow({ value, error, onChange }: Props) {
  const { colors: theme } = useAppTheme();
  const [isConfirming, setIsConfirming] = useState(false);

  if (!value) {
    return <Button label="Add birthday" onPress={() => onChange("2000-01-01")} />;
  }

  return (
    <>
      <DatePicker
        title="Birthday"
        selection={toBirthdayDate(value)}
        range={getBirthdayRange()}
        displayedComponents={["date"]}
        onDateChange={(date) => onChange(toBirthdayValue(date))}
      />
      {error ? (
        <Text modifiers={[font({ textStyle: "caption" }), foregroundStyle(theme.danger)]}>{error}</Text>
      ) : null}
      <ConfirmationDialog
        title="Remove birthday?"
        titleVisibility="visible"
        isPresented={isConfirming}
        onIsPresentedChange={setIsConfirming}
      >
        <ConfirmationDialog.Trigger>
          <Button role="destructive" label="Remove birthday" onPress={() => setIsConfirming(true)} />
        </ConfirmationDialog.Trigger>
        <ConfirmationDialog.Message>
          <Text>Your birthday will be deleted from your profile.</Text>
        </ConfirmationDialog.Message>
        <ConfirmationDialog.Actions>
          <Button role="destructive" label="Remove" onPress={() => onChange("")} />
          <Button role="cancel" label="Cancel" onPress={() => setIsConfirming(false)} />
        </ConfirmationDialog.Actions>
      </ConfirmationDialog>
    </>
  );
}
