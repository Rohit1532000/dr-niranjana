import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/home/Navbar";
import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { Services } from "@/components/home/Services";
import { Paediatric } from "@/components/home/Paediatric";
import { Credentials } from "@/components/home/Credentials";
import { AwardCeremony } from "@/components/home/AwardCeremony";
import { Testimonials } from "@/components/home/Testimonials";
import { Faq } from "@/components/home/Faq";
import { Contact } from "@/components/home/Contact";
import { Footer } from "@/components/home/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Dr. Niranjana Rajagopal | Best Neurosurgeon in Bangalore — Brain & Spine Specialist",
      },
      {
        name: "description",
        content:
          "Dr. Niranjana Rajagopal, MBBS, MS, MCh — President's Gold Medalist neurosurgeon in Bangalore. Brain aneurysm, brain tumor, spine surgery & paediatric neurosurgery with 3,000+ successful surgeries.",
      },
      {
        property: "og:title",
        content:
          "Dr. Niranjana Rajagopal | Best Neurosurgeon in Bangalore — Brain & Spine Specialist",
      },
      {
        property: "og:description",
        content:
          "President's Gold Medalist (NBE) neurosurgeon with 15+ years of experience. Advanced brain, spine and paediatric neurosurgery at Bangalore Baptist Hospital.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Physician",
          name: "Dr. Niranjana Rajagopal",
          medicalSpecialty: "Neurosurgery",
          description:
            "Senior Consultant Neurosurgeon specialising in brain, spine and paediatric neurosurgery in Bangalore.",
          telephone: "+91 63633 08821",
          email: "niranjana.rajagopal@gmail.com",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Bangalore",
            addressRegion: "Karnataka",
            postalCode: "560024",
            addressCountry: "IN",
          },
          worksFor: {
            "@type": "Hospital",
            name: "Bangalore Baptist Hospital",
          },
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Paediatric />
        <Credentials />
        <AwardCeremony />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
