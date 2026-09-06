import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { Paediatric } from "@/components/home/Paediatric";
import { Contact } from "@/components/home/Contact";

export const Route = createFileRoute("/paediatric-neurosurgery")({
  head: () => ({
    meta: [
      {
        title:
          "Paediatric Neurosurgery in Bangalore | Dr. Niranjana Rajagopal",
      },
      {
        name: "description",
        content:
          "Specialised brain and spine surgery for infants and children — hydrocephalus, congenital anomalies, paediatric tumours and craniovertebral junction disorders. 150+ paediatric cases.",
      },
      {
        property: "og:title",
        content: "Paediatric Neurosurgery in Bangalore | Dr. Niranjana Rajagopal",
      },
      {
        property: "og:description",
        content:
          "Child-focused neurosurgical care — hydrocephalus, spina bifida, craniosynostosis and paediatric brain tumours, with dedicated sub-specialty training.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PaediatricPage,
});

function PaediatricPage() {
  return (
    <PageShell
      eyebrow="Paediatric Neurosurgery"
      title="Gentle, specialised neurosurgical care for children"
      subtitle="Children are not small adults. Their brains and spines are still growing, so every decision balances immediate treatment with long-term development — backed by 150+ paediatric neurosurgical cases and dedicated sub-specialty training."
      crumbs={[{ label: "Paediatric Neurosurgery" }]}
    >
      <Paediatric variant="light" />
      <Contact />
    </PageShell>
  );
}
