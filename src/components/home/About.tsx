import { Award, Building2, GraduationCap, Languages } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import dr2 from "@/assets/dr2.png";

const highlights = [
  {
    icon: Award,
    title: "National Recognition",
    text: "Awarded the President's NBE Gold Medal for securing the highest marks in Neurosurgery in India.",
  },
  {
    icon: Building2,
    title: "Departmental Founder & Leader",
    text: "Established the Neurosurgery Department at CDSIMER and pioneered an apex Stroke treatment program.",
  },
  {
    icon: GraduationCap,
    title: "Extensive Clinical Volume",
    text: "Contributed to 5,000+ complex neurosurgical, skull base, and paediatric cases.",
  },
  {
    icon: Languages,
    title: "International Acclaim",
    text: "Honoured with prestigious Young Neurosurgeon's Awards by both WFSBS and WFNS (2021).",
  },
];

type AboutProps = {
  imageSrc?: string;
};

export function About({ imageSrc = dr2 }: AboutProps) {
  return (
    <section id="about" className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[440px_1fr] lg:gap-14">
          {/* Portrait */}
          <Reveal className="relative mx-auto w-full max-w-[380px] sm:max-w-[420px]">
            <div
              className="absolute -top-5 -left-5 h-28 w-28 rounded-3xl bg-teal-soft"
              aria-hidden="true"
            />
            <div
              className="absolute -right-5 -bottom-5 h-36 w-36 rounded-full border-[8px] border-teal/20"
              aria-hidden="true"
            />

            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] shadow-xl shadow-navy/10">
              <img
                src={imageSrc}
                alt="Dr. Niranjana Rajagopal in surgical scrubs at the hospital"
                className="h-full w-full object-cover object-top"
                loading="lazy"
              />
            </div>

            <div className="absolute -bottom-6 left-1/2 w-[85%] -translate-x-1/2 rounded-xl bg-navy-deep py-3.5 px-4 text-center shadow-lg">
              <p className="font-display text-2xl font-bold text-teal-bright">
                5,000+
              </p>
              <p className="text-xs font-semibold tracking-wider text-primary-foreground/80 uppercase">
                Neurosurgical Cases
              </p>
            </div>
          </Reveal>

          {/* Copy */}
          <Reveal className="pt-6 lg:pt-0" delay={120}>
            <p className="text-xs font-bold tracking-[0.28em] text-teal uppercase">
              Meet the Doctor
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-navy-deep sm:text-4xl lg:text-[2.5rem] lg:leading-tight">
              Dr. Niranjana Rajagopal
              <span className="mt-1 block text-base font-medium text-muted-foreground sm:text-lg">
                MBBS, MS, MCh — Senior Consultant Neurosurgeon
              </span>
            </h2>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-muted-foreground">
              Dr. Niranjana Rajagopal is a President's Gold Medalist neurosurgeon with over a decade of expertise in microsurgical, skull base, paediatric, and minimally invasive spine surgery, backed by advanced fellowships in Japan and India.
            </p>

            <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">
              As Founder &amp; Head of Neurosurgery at CDSIMER and currently Senior Consultant at Bangalore Baptist Hospital, Fortis Hospital, Unique Healthcare she combines high-volume surgical excellence, global research, and multilingual, compassionate patient care.
            </p>

            <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
              {highlights.map((h) => (
                <div
                  key={h.title}
                  className="rounded-xl border border-border bg-card p-4 transition-shadow hover:shadow-md hover:shadow-navy/5"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-soft">
                    <h.icon className="h-4.5 w-4.5 text-teal" />
                  </div>
                  <h3 className="mt-2.5 text-xs font-bold text-navy-deep sm:text-sm">
                    {h.title}
                  </h3>
                  <p className="mt-1 text-[11px] sm:text-xs leading-relaxed text-muted-foreground">
                    {h.text}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}