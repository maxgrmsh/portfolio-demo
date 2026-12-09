import type { Metadata } from "next";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { ContactIntro } from "@/components/sections/ContactIntro";

export const metadata: Metadata = {
  title: "Контакти — maxharmash",
  description: "Розкажіть про проєкт або просто напишіть. Відповідаю протягом одного робочого дня.",
};

/**
 * Contact page. Header, footer and the content wrapper come from the root layout.
 * The channels card (#contact-channels) is part of the first screen, inside ContactIntro.
 */
export default function ContactPage() {
  return (
    <>
      <ContactIntro />
      <ContactFormSection />
    </>
  );
}
