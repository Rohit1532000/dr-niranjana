import { Baby, CheckCircle2 } from "lucide-react";

const conditions = [
  {
    title: "Hydrocephalus in Children",
    text: "Endoscopic third ventriculostomy (ETV) and shunt surgery — including complex tuberculous hydrocephalus and hydrocephalus in achondroplasia.",
  },
  {
    title: "Neural Tube Defects",
    text: "Surgical repair of spina bifida, meningocele and myelomeningocele, with long-term multidisciplinary follow-up.",
  },
  {
    title: "Paediatric Brain Tumours",
    text: "Gentle, precision microsurgery for childhood brain tumours with careful protection of the developing brain.",
  },
  {
    title: "Chiari Malformations",
    text: "Posterior fossa decompression and duraplasty for Chiari malformations causing headaches, syringomyelia or balance problems.",
  },
  {
    title: "Head Injuries in Children",
    text: "Emergency neurosurgical care and rehabilitation planning for paediatric traumatic brain injury.",
  },
  {
    title: "Congenital Spine Disorders",
    text: "Correction of congenital spinal anomalies and tethered cord syndrome to protect growth and neurological function.",
  },
];

export function Paediatric({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const light = variant === "light";

  return (
    <section
      id="paediatric"
      className={`relative overflow-hidden py-20 lg:py-28 ${
        light ? "bg-background text-foreground" : "bg-navy-deep text-primary-foreground"
      }`}
    >
      {!light && <div className="plusgrid absolute inset-0" aria-hidden="true" />}
      <div
        className={`absolute top-0 right-0 h-96 w-96 rounded-full blur-3xl ${
          light ? "bg-teal/5" : "bg-teal/10"
        }`}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Intro */}
          <div>
            <div
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 ${
                light
                  ? "border-teal/30 bg-teal-soft"
                  : "border-teal-bright/40 bg-teal/10"
              }`}
            >
              <Baby className={`h-4 w-4 ${light ? "text-teal" : "text-teal-bright"}`} />
              <span
                className={`text-[11px] font-bold tracking-[0.18em] uppercase ${
                  light ? "text-teal" : "text-teal-bright"
                }`}
              >
                Dedicated Speciality
              </span>
            </div>
            <h2
              className={`mt-5 font-display text-3xl font-semibold sm:text-4xl lg:text-[2.75rem] lg:leading-tight ${
                light ? "text-navy-deep" : ""
              }`}
            >
              Paediatric Neurosurgery
            </h2>
            <p
              className={`mt-5 leading-relaxed ${
                light ? "text-muted-foreground" : "text-primary-foreground/75"
              }`}
            >
              Children's brains and spines need a different kind of surgical
              judgement. Dr. Niranjana completed advanced sub-specialty training
              in paediatric and skull base surgery (2022–2023) and has managed
              and performed more than{" "}
              <span
                className={`font-semibold ${light ? "text-teal" : "text-teal-bright"}`}
              >
                150 paediatric neurosurgical cases
              </span>{" "}
              at Brains Superspeciality Hospital, Bangalore, under Dr. N. K.
              Venkataramana.
            </p>
            <p
              className={`mt-4 leading-relaxed ${
                light ? "text-muted-foreground" : "text-primary-foreground/75"
              }`}
            >
              Her approach combines meticulous microsurgical technique with
              family-centred counselling — ensuring parents understand every
              step of their child's treatment and recovery.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { value: "150+", label: "Paediatric Cases" },
                { value: "2022–23", label: "Sub-specialty Training" },
              ].map((s) => (
                <div
                  key={s.label}
                  className={`rounded-2xl border p-5 ${
                    light
                      ? "border-border bg-card"
                      : "border-primary-foreground/10 bg-primary-foreground/5"
                  }`}
                >
                  <p
                    className={`font-display text-3xl font-semibold ${
                      light ? "text-teal" : "text-teal-bright"
                    }`}
                  >
                    {s.value}
                  </p>
                  <p
                    className={`mt-1 text-xs font-semibold tracking-widest uppercase ${
                      light ? "text-muted-foreground" : "text-primary-foreground/60"
                    }`}
                  >
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Conditions grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {conditions.map((c) => (
              <div
                key={c.title}
                className={`h-full rounded-2xl border p-5 transition-colors ${
                  light
                    ? "border-border bg-card hover:border-teal/40"
                    : "border-primary-foreground/10 bg-primary-foreground/5 backdrop-blur hover:border-teal-bright/40"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2
                    className={`h-5 w-5 shrink-0 ${light ? "text-teal" : "text-teal-bright"}`}
                  />
                  <h3
                    className={`text-sm font-bold ${light ? "text-navy-deep" : ""}`}
                  >
                    {c.title}
                  </h3>
                </div>
                <p
                  className={`mt-2.5 text-xs leading-relaxed ${
                    light ? "text-muted-foreground" : "text-primary-foreground/65"
                  }`}
                >
                  {c.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
