import { Award, CalendarCheck, Stethoscope } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import dr1 from "@/assets/dr1.png";

const stats = [
  { value: "5000+", label: "Successful Surgeries" },
  { value: "15+", label: "Years of Experience" },
  { value: "Gold", label: "President's NBE Medal" },
  { value: "22+", label: "Research Publications" },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-navy-deep pt-20 text-primary-foreground"
    >
      {/* decorative layers */}
      <div className="dotgrid absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -top-40 -left-40 h-[34rem] w-[34rem] rounded-full bg-teal/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute right-0 bottom-0 h-[28rem] w-[28rem] rounded-full bg-navy-soft/60 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pt-10 pb-12 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12 lg:px-8 lg:pt-16">
        {/* Copy */}
        <Reveal>
          <div className="inline-flex items-center rounded-full border border-teal-bright/40 bg-teal/10 px-4 py-1.5">
            <span className="text-[11px] font-bold tracking-[0.18em] text-teal-bright uppercase sm:text-xs">
              Senior Consultant Neurosurgeon
            </span>
          </div>

          <h1 className="mt-5 font-display text-3xl leading-tight font-semibold sm:text-4xl lg:text-[3.1rem]">
            Best Neurosurgeon in Bangalore —{" "}
            <span className="whitespace-nowrap text-teal-bright">
              Dr. Niranjana Rajagopal
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-primary-foreground/75 sm:text-base lg:text-lg">
            15+ years of neurosurgical excellence with 5,000+ successful brain
            &amp; spine surgeries. President's Gold Medalist (NBE),
            fellowship-trained in Japan, and internationally recognised for
            microsurgical, skull base, paediatric and spine surgery.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 rounded-full bg-teal px-6 py-3 text-sm font-bold text-primary-foreground shadow-lg shadow-teal/25 transition-all hover:bg-teal-bright hover:shadow-teal/40"
            >
              <CalendarCheck className="h-4 w-4" />
              Book Consultation
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2.5 rounded-full border border-primary-foreground/30 px-6 py-3 text-sm font-bold text-primary-foreground transition-all hover:border-teal-bright hover:text-teal-bright"
            >
              <Stethoscope className="h-4 w-4" />
              Meet Dr. Niranjana
            </a>
          </div>

          <div className="mt-6 flex items-center gap-2 text-xs sm:text-sm text-primary-foreground/60">
            <Award className="h-4 w-4 shrink-0 text-gold" />
            <span>
              Young Neurosurgeon's Award — WFSBS &amp; WFNS, 2021 · Karnataka
              Healthcare Leadership Award, 2025
            </span>
          </div>
        </Reveal>

        {/* Portrait */}
        <Reveal
          className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px]"
          delay={150}
        >
          <div
            className="absolute -inset-3 rounded-[2.5rem] border border-teal-bright/20"
            aria-hidden="true"
          />
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-gradient-to-b from-navy-soft to-navy shadow-2xl">
            <img
              src={dr1}
              alt="Dr. Niranjana Rajagopal — Senior Consultant Neurosurgeon, Bangalore"
              className="h-full w-full object-cover object-top"
              loading="eager"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/50 to-transparent p-5 pt-12">
              <p className="font-display text-lg font-semibold sm:text-xl">
                Dr. Niranjana Rajagopal
              </p>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-teal-bright uppercase sm:text-xs">
                MBBS, MS, MCh · Brain &amp; Spine Surgeon
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Stats bar */}
      <Reveal className="relative border-t border-primary-foreground/10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-primary-foreground/10 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {stats.map((s) => (
            <div
              key={s.label}
              className="px-4 py-6 text-center sm:px-6 sm:py-7 sm:text-left"
            >
              <p className="font-display text-2xl font-semibold text-teal-bright sm:text-3xl lg:text-4xl">
                {s.value}
              </p>
              <p className="mt-1 text-[10px] font-bold tracking-[0.16em] text-primary-foreground/60 uppercase sm:text-[11px]">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}