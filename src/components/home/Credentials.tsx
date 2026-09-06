import {
  Award,
  BookOpen,
  Briefcase,
  GraduationCap,
  Medal,
  Users,
} from "lucide-react";

const experience = [
  {
    years: "2026 – Present",
    role: "Senior Consultant Neurosurgeon",
    place: "Bangalore Baptist Hospital, Bangalore",
  },
  {
    years: "2023 – 2026",
    role: "Associate Professor & Head of Department",
    place: "CDSIMER — Founder & Head of Neurosurgery",
  },
  {
    years: "2022 – 2023",
    role: "Consultant Neurosurgeon",
    place: "Brains Superspeciality Hospital, Bangalore",
  },
  {
    years: "2018 – 2022",
    role: "Junior Consultant → Consultant",
    place: "Sri Sathya Sai Institute of Higher Medical Sciences (SSSIHMS)",
  },
  {
    years: "2011 – 2018",
    role: "Resident → Senior Resident, Neurosurgery",
    place: "SSSIHMS, Bangalore — 3,000+ cases under Dr. A. S. Hegde",
  },
  {
    years: "2009 – 2011",
    role: "Non-PG Resident",
    place: "HCG, Bangalore",
  },
];

const education = [
  {
    year: "2024",
    title: "Fellowship in Endoscopic Spine Surgery (UBE)",
    place: "Pune, India",
  },
  {
    year: "2024",
    title: "Fellowship in Minimally Invasive Spine Surgery",
    place: "MISSAB, India",
  },
  {
    year: "2022 – 2023",
    title: "Advanced Sub-specialties — Paediatric & Skull Base Surgery",
    place: "Bangalore, India",
  },
  {
    year: "2018",
    title: "Fellowship in Microvascular Surgery",
    place: "Fujita Health University, Japan",
  },
  {
    year: "2011 – 2015",
    title: "DNB Neurosurgery — Gold Medalist",
    place: "Sri Sathya Sai Institute of Higher Medical Sciences",
  },
  {
    year: "2003 – 2009",
    title: "MBBS",
    place: "M. S. Ramaiah Medical College & Hospital, Bangalore",
  },
];

const awards = [
  {
    title: "President's NBE Gold Medal",
    detail:
      "Highest marks in Neurosurgery in the country — 2019 Convocation (December 2015 session).",
  },
  {
    title: "Karnataka Healthcare Leadership Award, 2025",
    detail: "Awarded by the World Health & Wellness Congress.",
  },
  {
    title: "Young Neurosurgeon's Award — 2nd Prize, 2021",
    detail: "World Federation of Skull Base Societies (WFSBS).",
  },
  {
    title: "Young Neurosurgeon's Award — 3rd Prize, 2021",
    detail: "World Federation of Neurosurgical Societies (WFNS).",
  },
  {
    title: "Best Scientific Paper — Skullbasecon 2022",
    detail: "Sphenoid ostium morphometry in Acromegaly.",
  },
  {
    title: "Best Scientific Paper — NSSA 2015",
    detail:
      "Lumbar paraspinal muscle morphometry in adult isthmic spondylolisthesis.",
  },
];

const affiliations = [
  "Neuro Spinal Surgeons Association (NSSA), India",
  "National Skull Base Society of India",
  "Neurological Society of India",
  "Neuroendoscopy Society of India",
];

export function Credentials() {
  return (
    <section id="experience" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold tracking-[0.28em] text-teal uppercase">
            Credentials
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-navy-deep sm:text-4xl lg:text-[2.75rem]">
            Experience, Training &amp; Recognition
          </h2>
          <p className="mt-4 text-muted-foreground">
            A career built at India's leading neurosciences institutes, refined
            through international fellowships and recognised with national and
            global awards.
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          {/* Experience timeline */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-deep">
                <Briefcase className="h-5 w-5 text-teal-bright" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-navy-deep">
                Professional Experience
              </h3>
            </div>
            <div className="mt-8 space-y-0 border-l-2 border-teal/30 pl-0">
              {experience.map((e) => (
                <div key={e.years} className="relative pb-8 pl-8 last:pb-0">
                  <span className="absolute top-1.5 -left-[7px] h-3 w-3 rounded-full border-2 border-teal bg-card" />
                  <p className="text-xs font-bold tracking-widest text-teal uppercase">
                    {e.years}
                  </p>
                  <p className="mt-1 font-semibold text-navy-deep">{e.role}</p>
                  <p className="text-sm text-muted-foreground">{e.place}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Education & fellowships */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-deep">
                <GraduationCap className="h-5 w-5 text-teal-bright" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-navy-deep">
                Education &amp; Fellowships
              </h3>
            </div>
            <div className="mt-8 space-y-4">
              {education.map((ed) => (
                <div
                  key={ed.title}
                  className="flex gap-4 rounded-2xl border border-border bg-card p-5 transition-shadow hover:shadow-lg hover:shadow-navy/5"
                >
                  <div className="shrink-0 rounded-lg bg-teal-soft px-3 py-1.5 text-center text-xs font-bold text-teal">
                    {ed.year}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-navy-deep">
                      {ed.title}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {ed.place}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Awards */}
        <div className="mt-20">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-deep">
              <Medal className="h-5 w-5 text-teal-bright" />
            </div>
            <h3 className="font-display text-2xl font-semibold text-navy-deep">
              Awards &amp; Honours
            </h3>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {awards.map((a) => (
              <div
                key={a.title}
                className="rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/5"
              >
                <Award className="h-6 w-6 text-gold" />
                <h4 className="mt-3 text-sm font-bold text-navy-deep">
                  {a.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {a.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Research + affiliations */}
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-navy-deep p-8 text-primary-foreground sm:p-10">
            <div className="flex items-center gap-3">
              <BookOpen className="h-6 w-6 text-teal-bright" />
              <h3 className="font-display text-xl font-semibold">
                Research &amp; Publications
              </h3>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/75">
              Author of <span className="font-bold text-teal-bright">22 peer-reviewed publications</span>{" "}
              in journals including World Neurosurgery, Asian Journal of
              Neurosurgery and Neurology India — spanning brain aneurysms,
              skull base surgery, spine biomechanics, telemedicine in
              neurosurgery and pituitary outcomes. International presentations
              include the Nagoya–Shanghai Neurosurgical Forum, Japan, and
              invited faculty talks on AI in Neuroscience (2025).
            </p>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/75">
              Active teacher and mentor — Faculty at CDSIMER's Medical
              Education Unit, academic coordinator &amp; mentor to residents at
              SSSIHMS (2017–2022), and thesis co-advisor for neurosurgery
              residents.
            </p>
          </div>
          <div className="rounded-3xl border border-border bg-card p-8 sm:p-10">
            <div className="flex items-center gap-3">
              <Users className="h-6 w-6 text-teal" />
              <h3 className="font-display text-xl font-semibold text-navy-deep">
                Professional Affiliations
              </h3>
            </div>
            <ul className="mt-5 space-y-3">
              {affiliations.map((a) => (
                <li
                  key={a}
                  className="flex items-center gap-3 rounded-xl bg-ice px-4 py-3 text-sm font-medium text-navy-deep"
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-teal" />
                  {a}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
              Workshops &amp; courses: ESMINT (UK), AO Spine, NeuroendoCon,
              microvascular anastomosis at NIMHANS, Neurovascon, NSSA spine
              workshops and CVJ &amp; deformity-correction workshops.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
