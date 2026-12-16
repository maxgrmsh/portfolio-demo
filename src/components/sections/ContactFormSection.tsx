import { ContactForm } from "@/app/_components/ContactForm";

/**
 * Contact page: the same request form as on the home page.
 * Below lg one column; from lg the heading sits on the left, the form on the right.
 */
export function ContactFormSection() {
  return (
    <section
      id="contact-form"
      aria-labelledby="contact-form-title"
      className="mt-section grid scroll-mt-8 gap-8 border border-line bg-surface p-6 md:p-8 lg:grid-cols-12 lg:gap-6"
    >
      <h2 id="contact-form-title" data-scroll="title" className="font-mono text-heading lg:col-span-5">
        Напишіть тут
      </h2>
      <div data-scroll="text" className="lg:col-span-6 lg:col-start-7">
        <ContactForm />
      </div>
    </section>
  );
}
