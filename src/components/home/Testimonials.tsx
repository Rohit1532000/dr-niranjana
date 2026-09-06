import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "After two years of severe back pain, Dr. Niranjana's minimally invasive spine surgery gave me my life back. I was walking the next day and back at work within weeks. Her explanation before surgery gave our whole family complete confidence.",
    name: "Ramesh K.",
    detail: "Lumbar Disc Surgery · Bangalore",
  },
  {
    quote:
      "My 6-year-old daughter needed surgery for hydrocephalus. Dr. Niranjana was so gentle with her and so patient with us. The endoscopic procedure went smoothly and today she is a happy, healthy schoolgirl.",
    name: "Priya & Suresh M.",
    detail: "Paediatric ETV · Parents",
  },
  {
    quote:
      "Being told you have a brain aneurysm is terrifying. Dr. Niranjana explained every option calmly and clearly. The clipping surgery was a complete success — her skill and compassion are truly exceptional.",
    name: "Anitha R.",
    detail: "Brain Aneurysm Clipping · Chennai",
  },
  {
    quote:
      "My father's stroke was treated under the program Dr. Niranjana set up. The speed and coordination of her team made all the difference to his recovery. We are forever grateful.",
    name: "Deepak S.",
    detail: "Stroke Care · Bangalore",
  },
  {
    quote:
      "I consulted many doctors for cervical spondylosis before meeting Dr. Niranjana. She was the first to explain exactly what was wrong and why surgery would help. Six months on, my arm pain and numbness are completely gone.",
    name: "Mohammed F.",
    detail: "Cervical Spine Surgery · Hyderabad",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(
    () => setIndex((i) => (i + 1) % testimonials.length),
    [],
  );
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length),
    [],
  );

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [next, paused]);

  return (
    <section id="testimonials" className="bg-ice py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold tracking-[0.28em] text-teal uppercase">
            Patient Stories
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-navy-deep sm:text-4xl lg:text-[2.75rem]">
            What Patients Say
          </h2>
          <p className="mt-4 text-muted-foreground">
            Real outcomes, real recoveries — from brain aneurysm surgery to
            paediatric care and minimally invasive spine procedures.
          </p>
        </div>

        <div
          className="relative mx-auto mt-14 max-w-4xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-xl shadow-navy/5">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {testimonials.map((t) => (
                <figure
                  key={t.name}
                  className="w-full shrink-0 px-8 py-12 text-center sm:px-16"
                >
                  <Quote className="mx-auto h-10 w-10 text-teal/30" />
                  <div className="mt-4 flex justify-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-gold text-gold"
                      />
                    ))}
                  </div>
                  <blockquote className="mt-6 text-base leading-relaxed text-navy-deep sm:text-lg">
                    "{t.quote}"
                  </blockquote>
                  <figcaption className="mt-6">
                    <p className="font-display text-lg font-semibold text-navy-deep">
                      {t.name}
                    </p>
                    <p className="mt-1 text-xs font-semibold tracking-widest text-teal uppercase">
                      {t.detail}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          {/* Controls */}
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="absolute top-1/2 -left-4 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-navy-deep shadow-lg transition-colors hover:bg-teal hover:text-navy-deep sm:-left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="absolute top-1/2 -right-4 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-navy-deep shadow-lg transition-colors hover:bg-teal hover:text-navy-deep sm:-right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Dots */}
          <div className="mt-8 flex justify-center gap-2.5">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  i === index ? "w-8 bg-teal" : "w-2.5 bg-navy/20 hover:bg-navy/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
