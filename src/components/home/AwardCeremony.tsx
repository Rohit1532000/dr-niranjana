import award1 from "@/assets/award1.webp";
import award2 from "@/assets/award2.webp";
import award3 from "@/assets/award3.webp";

const awardImages = [
  { src: award1, alt: "Karnataka Healthcare Leadership Award ceremony photo 1" },
  { src: award2, alt: "Karnataka Healthcare Leadership Award ceremony photo 2" },
  { src: award3, alt: "Karnataka Healthcare Leadership Award ceremony photo 3" },
];

export function AwardCeremony() {
  return (
    <section className="bg-background pt-4 pb-20 lg:pt-6 lg:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-display text-3xl font-semibold text-navy-deep sm:text-4xl lg:text-[2.75rem]">
          Karnataka Healthcare Leadership Award Ceremony
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {awardImages.map((image) => (
            <img
              key={image.src}
              src={image.src}
              alt={image.alt}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full rounded-2xl border border-border object-cover shadow-lg shadow-navy/5"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
