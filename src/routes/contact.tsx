import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { Contact } from "@/components/home/Contact";
import { Faq } from "@/components/home/Faq";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Appointments | Dr. Niranjana Rajagopal, Neurosurgeon" },
      {
        name: "description",
        content:
          "Book a neurosurgery consultation with Dr. Niranjana Rajagopal in Bangalore. Clinic address, phone, email and an online appointment request form.",
      },
      {
        property: "og:title",
        content: "Contact & Appointments | Dr. Niranjana Rajagopal",
      },
      {
        property: "og:description",
        content:
          "Request an appointment for brain, spine or paediatric neurosurgery consultation in Bangalore.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <PageShell
      eyebrow="Contact Us"
      title="Book a consultation with Dr. Niranjana Rajagopal"
      subtitle="Share your symptoms and reports, and our team will get back to you with an appointment slot. For emergencies, please call directly."
      crumbs={[{ label: "Contact Us" }]}
    >
      <Contact variant="light" />
      <Faq />
    </PageShell>
  );
}
