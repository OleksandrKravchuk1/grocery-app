import { useAppTheme } from "@/src/context/ThemeContext";
import { FAQ_ITEMS } from "@/src/features/support/constants/faqConstants";
import { DisclosureGroup, Section, Text } from "@expo/ui/swift-ui";
import { foregroundStyle } from "@expo/ui/swift-ui/modifiers";
import { useState } from "react";

export function FaqList() {
  const { colors: theme } = useAppTheme();
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  return (
    <Section title="Frequently asked questions">
      {FAQ_ITEMS.map(({ question, answer }) => (
        <DisclosureGroup
          key={question}
          label={question}
          isExpanded={openQuestion === question}
          onIsExpandedChange={(isExpanded) =>
            setOpenQuestion((current) => (isExpanded ? question : current === question ? null : current))
          }
        >
          <Text modifiers={[foregroundStyle(theme.muted)]}>{answer}</Text>
        </DisclosureGroup>
      ))}
    </Section>
  );
}
