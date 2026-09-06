import { createFileRoute, notFound } from "@tanstack/react-router";
import { TreatmentDetail } from "@/components/TreatmentDetail";
import { brainTreatments, findTreatment } from "@/lib/treatments";

export const Route = createFileRoute("/brain-treatments/$slug")({
  loader: ({ params }) => {
    const treatment = findTreatment("brain", params.slug);
    if (!treatment) throw notFound();
    return { treatment };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Treatment not found" }, { name: "robots", content: "noindex" }],
      };
    }
    const t = loaderData.treatment;
    const title = `${t.title} in Bangalore | Dr. Niranjana Rajagopal`;
    return {
      meta: [
        { title },
        { name: "description", content: t.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: t.summary },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: BrainTreatmentPage,
});

function BrainTreatmentPage() {
  const { treatment } = Route.useLoaderData();
  return (
    <TreatmentDetail
      treatment={treatment}
      category="brain"
      related={brainTreatments.filter((t) => t.slug !== treatment.slug)}
    />
  );
}
