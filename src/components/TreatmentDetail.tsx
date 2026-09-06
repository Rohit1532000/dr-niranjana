import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Clock, Phone, Stethoscope } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { Reveal } from "@/components/Reveal";
import type { Treatment } from "@/lib/treatments";

export function TreatmentDetail({
  treatment,
  category,
  related,
}: {
  treatment: Treatment;
  category: "brain" | "spine";
  related: Treatment[];
}) {
  const isBrain = category === "brain";
  const base = isBrain ? "/brain-treatments/$slug" : "/spine-treatments/$slug";
  const groupLabel = isBrain ? "Brain Treatments" : "Spine Treatments";
  const homeAnchor = isBrain ? "brain-treatments" : "spine-treatments";

  return (
    <PageShell
      eyebrow={groupLabel}
      title={treatment.title}
      subtitle={treatment.tagline}
      crumbs={[{ label: groupLabel }, { label: treatment.title }]}
    >
      {/* Overview */}
      <section className="bg-background py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.6fr_1fr] lg:px-8">
          <div>
            <Reveal>
              <p className="text-xs font-bold tracking-[0.28em] text-teal uppercase">
                Overview
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold text-navy-deep sm:text-3xl">
                Understanding {treatment.title.replace(/ Treatment| Surgery$/, "")}
              </h2>
              {treatment.intro.map((p) => (
                <p key={p} className="mt-4 leading-relaxed text-muted-foreground">
                  {p}
                </p>
              ))}
            </Reveal>

            <Reveal delay={80} className="mt-12">
              <h3 className="font-display text-xl font-semibold text-navy-deep">
                Symptoms &amp; warning signs
              </h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {treatment.symptoms.map((s) => (
                  <li
                    key={s}
                    className="flex gap-3 rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={120} className="mt-12">
              <h3 className="font-display text-xl font-semibold text-navy-deep">
                How the treatment is approached
              </h3>
              <div className="mt-5 space-y-4">
                {treatment.approach.map((a, i) => (
                  <div
                    key={a.title}
                    className="flex gap-4 rounded-2xl border border-border bg-card p-5"
                  >
                    <span className="font-display text-lg font-semibold text-teal">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h4 className="font-display text-base font-semibold text-navy-deep">
                        {a.title}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {a.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={160} className="mt-12">
              <div className="rounded-3xl bg-ice p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-teal" />
                  <h3 className="font-display text-xl font-semibold text-navy-deep">
                    Recovery &amp; follow-up
                  </h3>
                </div>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {treatment.recovery}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Sidebar */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <div className="rounded-3xl bg-navy-deep p-6 text-primary-foreground sm:p-8">
                <Stethoscope className="h-8 w-8 text-teal-bright" />
                <h3 className="mt-4 font-display text-xl font-semibold">
                  Speak to Dr. Niranjana
                </h3>
                <p className="mt-2 text-sm text-primary-foreground/70">
                  Share your MRI or CT reports for a considered second opinion on
                  whether surgery is truly needed.
                </p>
                <Link
                  to="/contact"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-teal-bright"
                >
                  <Phone className="h-4 w-4" />
                  Book Consultation
                </Link>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-6 rounded-3xl border border-border bg-card p-6">
                <p className="text-xs font-bold tracking-[0.28em] text-teal uppercase">
                  Other {groupLabel}
                </p>
                <div className="mt-4 space-y-1">
                  {related.map((t) => (
                    <Link
                      key={t.slug}
                      to={base}
                      params={{ slug: t.slug }}
                      className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-navy-deep transition-colors hover:bg-teal-soft hover:text-teal"
                    >
                      {t.title}
                      <ArrowRight className="h-4 w-4 shrink-0 opacity-60" />
                    </Link>
                  ))}
                </div>
                <Link
                  to="/"
                  hash={homeAnchor}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal hover:underline"
                >
                  View all {groupLabel.toLowerCase()}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </PageShell>
  );
}
