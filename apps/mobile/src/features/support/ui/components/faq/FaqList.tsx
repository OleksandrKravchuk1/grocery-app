import { useAppTheme } from "@/src/context/ThemeContext";
import { FAQ_ITEMS } from "@/src/features/support/constants/faqConstants";
import { SupportCard } from "@/src/features/support/ui/components/SupportCard";
import { SymbolView } from "expo-symbols";
import { useState } from "react";
import { LayoutAnimation, Pressable, StyleSheet, Text, View } from "react-native";

export function FaqList() {
  const { colors: theme } = useAppTheme();
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  const toggle = (question: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpenQuestion((current) => (current === question ? null : question));
  };

  return (
    <SupportCard
      icon={{ ios: "questionmark.circle", android: "help" }}
      title="Frequently Asked Questions"
      subtitle="Find quick answers below"
    >
      {FAQ_ITEMS.map(({ question, answer }, index) => {
        const isExpanded = openQuestion === question;
        const isLast = index === FAQ_ITEMS.length - 1;

        return (
          <View key={question} style={!isLast && { borderBottomColor: theme.border, borderBottomWidth: 1 }}>
            <Pressable
              onPress={() => toggle(question)}
              style={styles.row}
              accessibilityRole="button"
              accessibilityLabel={question}
              accessibilityState={{ expanded: isExpanded }}
            >
              <Text style={[styles.question, { color: theme.text }]}>{question}</Text>
              <SymbolView
                name={
                  isExpanded
                    ? { ios: "chevron.up", android: "keyboard_arrow_up" }
                    : { ios: "chevron.down", android: "keyboard_arrow_down" }
                }
                size={18}
                tintColor={theme.muted}
              />
            </Pressable>
            {isExpanded && <Text style={[styles.answer, { color: theme.muted }]}>{answer}</Text>}
          </View>
        );
      })}
    </SupportCard>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
    gap: 12,
  },
  question: {
    flex: 1,
    fontSize: 15,
    fontWeight: "600",
    lineHeight: 22,
  },
  answer: {
    paddingBottom: 14,
    paddingHorizontal: 4,
    fontSize: 14,
    lineHeight: 22,
  },
});
