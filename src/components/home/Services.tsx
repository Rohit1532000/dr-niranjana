import { Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  Baby,
  Bone,
  Brain,
  CircuitBoard,
  CloudRain,
  Droplets,
  HeartPulse,
  Layers,
  Microscope,
  MoveVertical,
  PersonStanding,
  Scan,
  ShieldPlus,
  Sparkles,
  Spline,
  Zap,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { brainTreatments, spineTreatments, type Treatment } from "@/lib/treatments";

const icons: Record<string, typeof Brain> = {
  "brain-aneurysm-treatment": Activity,
  "brain-tumor-surgery": Brain,
  "headache-migraine-treatment": Zap,
  "hydrocephalus-treatment": Droplets,
  "head-injury-treatment": ShieldPlus,
  "blood-clot-in-brain-treatment": CloudRain,
  "brain-tumor-care": Scan,
  "stroke-treatment": HeartPulse,
  "back-pain-treatment": Spline,
  "cervical-spine-surgery": Bone,
  "degenerative-disc-disease": Layers,
  "disc-replacement-surgery": Sparkles,
  "scoliosis-treatment": PersonStanding,
  "spinal-stenosis-surgery": MoveVertical,
  "atlanto-axial-dislocation-treatment": CircuitBoard,
  "spinal-tuberculosis-treatment": Microscope,
  "endoscopic-removal-of-spinal-tumors": Scan,
};

function BrainCard({ treatment }: { treatment: Treatment }) {
  const Icon = icons[treatment.slug] ?? Brain;
  return (
    <div className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-teal/40 hover:shadow-xl hover:shadow-navy/5">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-soft transition-colors group-hover:bg-teal">
        <Icon className="h-6 w-6 text-teal transition-colors group-hover:text-navy-deep" />
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold text-navy-deep">
        {treatment.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
        {treatment.summary}
      </p>
      <Link
        to="/brain-treatments/$slug"
        params={{ slug: treatment.slug }}
        className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-teal transition-colors hover:text-navy-deep"
      >
        Know More
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
}

function SpineCard({ treatment }: { treatment: Treatment }) {
  const Icon = icons[treatment.slug] ?? Spline;
  return (
    <div className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-teal/40 hover:shadow-xl hover:shadow-navy/5">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-soft transition-colors group-hover:bg-teal">
        <Icon className="h-6 w-6 text-teal transition-colors group-hover:text-navy-deep" />
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold text-navy-deep">
        {treatment.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
        {treatment.summary}
      </p>
      <Link
        to="/spine-treatments/$slug"
        params={{ slug: treatment.slug }}
        className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-teal transition-colors hover:text-navy-deep"
      >
        Know More
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className="bg-ice py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold tracking-[0.28em] text-teal uppercase">
            Our Services
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-navy-deep sm:text-4xl lg:text-[2.75rem]">
            Advanced Brain &amp; Spine Treatments
          </h2>
          <p className="mt-4 text-muted-foreground">
            From complex brain aneurysms to minimally invasive spine surgery —
            every treatment plan is evidence-based, precise and tailored to the
            individual patient.
          </p>
        </Reveal>

        {/* Brain */}
        <div id="brain-treatments" className="mt-16 scroll-mt-24">
          <Reveal className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy-deep">
              <Brain className="h-6 w-6 text-teal-bright" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-semibold text-navy-deep">
                Brain Treatment
              </h3>
              <p className="text-sm text-muted-foreground">
                Microsurgical, skull base &amp; endoscopic neurosurgery
              </p>
            </div>
            <div className="ml-4 hidden h-px flex-1 bg-border sm:block" />
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {brainTreatments.map((t, i) => (
              <Reveal key={t.slug} delay={(i % 4) * 70} className="h-full">
                <BrainCard treatment={t} />
              </Reveal>
            ))}
          </div>
        </div>

        {/* Spine */}
        <div id="spine-treatments" className="mt-20 scroll-mt-24">
          <Reveal className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy-deep">
              <Spline className="h-6 w-6 text-teal-bright" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-semibold text-navy-deep">
                Spine Treatment
              </h3>
              <p className="text-sm text-muted-foreground">
                Minimally invasive, endoscopic &amp; deformity spine surgery
              </p>
            </div>
            <div className="ml-4 hidden h-px flex-1 bg-border sm:block" />
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {spineTreatments.map((t, i) => (
              <Reveal key={t.slug} delay={(i % 3) * 70} className="h-full">
                <SpineCard treatment={t} />
              </Reveal>
            ))}
          </div>
        </div>

        {/* Paediatric teaser */}
        <Reveal className="mt-16">
          <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-navy-deep p-8 text-primary-foreground sm:p-10 lg:flex-row">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-teal/20">
                <Baby className="h-6 w-6 text-teal-bright" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold">
                  Paediatric Neurosurgery
                </h3>
                <p className="mt-1 max-w-xl text-sm text-primary-foreground/70">
                  Specialised brain and spine care for infants and children —
                  150+ paediatric neurosurgical cases with dedicated
                  sub-specialty training.
                </p>
              </div>
            </div>
            <Link
              to="/paediatric-neurosurgery"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-teal px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-teal-bright"
            >
              Explore Paediatric Care
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
