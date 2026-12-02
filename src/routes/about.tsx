import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { About } from "@/components/home/About";
import { Credentials } from "@/components/home/Credentials";
import { Testimonials } from "@/components/home/Testimonials";
import drNiranjana from "@/assets/drniranjana.jpeg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Dr. Niranjana Rajagopal | Neurosurgeon in Bangalore" },
      {
        name: "description",
        content:
          "Meet Dr. Niranjana Rajagopal, MBBS, MS, MCh — President's Gold Medalist neurosurgeon with 15+ years of experience, 3,000+ brain and spine surgeries and international fellowships in Japan.",
      },
      {
        property: "og:title",
        content: "About Dr. Niranjana Rajagopal | Neurosurgeon in Bangalore",
      },
      {
        property: "og:description",
        content:
          "Education, fellowships, awards and research of Dr. Niranjana Rajagopal — Senior Consultant Neurosurgeon, brain, spine and paediatric neurosurgery.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageShell
      eyebrow="About the Doctor"
      title="Dr. Niranjana Rajagopal — Senior Consultant Neurosurgeon"
      subtitle="President's Gold Medalist (NBE) with over 15 years in neurosurgery, 5,000+ brain and spine surgeries, and advanced international training in microvascular, skull base and endoscopic spine surgery."
      crumbs={[{ label: "About" }]}
    >
      <About imageSrc={drNiranjana} />
      <Credentials />
      <Testimonials />
    </PageShell>
  );
}
