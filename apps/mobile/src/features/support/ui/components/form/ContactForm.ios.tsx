import { TextRow } from "@/src/components/form/TextRow.ios";
import { useSupportForm } from "@/src/features/support/hooks/useSupportForm";
import { Button, Section, Text } from "@expo/ui/swift-ui";
import { frame } from "@expo/ui/swift-ui/modifiers";

export function ContactForm() {
  const form = useSupportForm();

  return (
    <Section title="Contact us" footer={<Text>Your message opens in the mail app, where you can send it.</Text>}>
      <form.Field name="subject">
        {(field) => (
          <TextRow
            label="Subject"
            error={field.state.meta.errors[0]?.message}
            onChange={field.handleChange}
          />
        )}
      </form.Field>
      <form.Field name="message">
        {(field) => (
          <TextRow
            label="Message"
            placeholder="Describe your issue or question"
            error={field.state.meta.errors[0]?.message}
            onChange={field.handleChange}
            axis="vertical"
            modifiers={[frame({ minHeight: 100, alignment: "topLeading" })]}
          />
        )}
      </form.Field>
      <Button label="Write Email" systemImage="envelope" onPress={() => void form.handleSubmit()} />
    </Section>
  );
}
