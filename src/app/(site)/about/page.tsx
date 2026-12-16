import type { Metadata } from "next";
import { AboutApproach } from "@/components/sections/AboutApproach";
import { AboutContact } from "@/components/sections/AboutContact";
import { AboutExperience } from "@/components/sections/AboutExperience";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";

export const metadata: Metadata = {
  title: "Про мене — maxharmash",
  description: "Автоматизую рутину медіа й команд за допомогою AI-агентів.",
};

/** About page. Header, footer and the content wrapper come from the root layout. */
export default function AboutPage() {
  return (
    <>
      <AboutIntro />
      <ScrollReveal>
        <AboutApproach />
        <AboutExperience />
        <AboutContact />
      </ScrollReveal>
    </>
  );
}
