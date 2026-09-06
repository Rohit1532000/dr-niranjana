import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Clock,
  Languages,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { z } from "zod";
import { Reveal } from "@/components/Reveal";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(100, "Name must be under 100 characters"),
  phone: z
    .string()
    .trim()
    .regex(/^[+]?[0-9\s-]{8,15}$/, "Please enter a valid phone number"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .max(255),
  concern: z.string().trim().min(1, "Please select a concern"),
  message: z
    .string()
    .trim()
    .min(
      10,
      "Please briefly describe your condition (min. 10 characters)"
    )
    .max(1000, "Message must be under 1000 characters"),
});

type FormState = z.infer<typeof contactSchema>;

const concerns = [
  "Brain Aneurysm",
  "Brain Tumor",
  "Headache / Migraine",
  "Hydrocephalus",
  "Head Injury",
  "Stroke",
  "Back Pain / Spine",
  "Cervical Spine",
  "Scoliosis / Deformity",
  "Spinal Tuberculosis",
  "Paediatric Neurosurgery",
  "Other",
];

const details = [
  {
    icon: MapPin,
    label: "Consultation Clinic",
    value:
      "Baptist Hospital, Fortis Hospital, Unique Healthcare in Bangalore, Karnataka",
  },
  {
    icon: Phone,
    label: "Phone / WhatsApp",
    value: "+91 63633 08821",
    href: "tel:+916363308821",
  },
  {
    icon: Mail,
    label: "Email",
    value: "niranjana.rajagopal@gmail.com",
    href: "mailto:niranjana.rajagopal@gmail.com",
  },
  {
    icon: Clock,
    label: "OPD Timings",
    value: "Monday – Saturday · 9:00 AM – 5:00 PM (by appointment)",
  },
  // {
  //   icon: Languages,
  //   label: "Languages Spoken",
  //   value: "Tamil · English · Hindi · Kannada · Telugu · Malayalam",
  // },
];

const initial: FormState = {
  name: "",
  phone: "",
  email: "",
  concern: "",
  message: "",
};

export function Contact() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});
  const [submitted, setSubmitted] = useState(false);

  const update = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();

    const result = contactSchema.safeParse(form);

    if (!result.success) {
      const fieldErrors: Partial<Record<keyof FormState, string>> = {};

      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof FormState;

        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }

      setErrors(fieldErrors);
      return;
    }

    setSubmitted(true);
  };

  const inputClass =
    "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-teal focus:ring-2 focus:ring-teal/25 focus:outline-none transition-all";

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-navy-deep py-20 text-primary-foreground lg:py-28"
    >
      <div className="dotgrid absolute inset-0" aria-hidden="true" />

      <div
        className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-teal/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold tracking-[0.28em] text-teal-bright uppercase">
            Contact
          </p>

          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl lg:text-[2.75rem]">
            Book Your Consultation
          </h2>

          <p className="mt-4 text-primary-foreground/70">
            Take the first step towards recovery. Reach out directly or send
            an appointment request — every message is reviewed personally by
            Dr. Niranjana&apos;s team.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left: details */}
          <Reveal>
            <div className="space-y-4">
              {details.map((d) => (
                <div
                  key={d.label}
                  className="flex items-start gap-4 rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal/15">
                    <d.icon className="h-5 w-5 text-teal-bright" />
                  </div>

                  <div>
                    <p className="text-xs font-bold tracking-widest text-teal-bright uppercase">
                      {d.label}
                    </p>

                    {d.href ? (
                      <a
                        href={d.href}
                        className="mt-1 block text-sm font-medium text-primary-foreground transition-colors hover:text-teal-bright"
                      >
                        {d.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm font-medium text-primary-foreground">
                        {d.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 rounded-xl border border-gold/30 bg-gold/10 px-4 py-3 text-xs leading-relaxed text-primary-foreground/80">
              For medical emergencies (sudden severe headache, weakness of
              limbs, seizures, head injury), please go directly to the nearest
              hospital emergency department — do not wait for an appointment.
            </p>
          </Reveal>

          {/* Right: form */}
          <div className="rounded-3xl bg-card p-7 text-card-foreground shadow-2xl sm:p-9">
            {submitted ? (
              <div className="flex h-full min-h-[24rem] flex-col items-center justify-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-soft">
                  <CheckCircle2 className="h-8 w-8 text-teal" />
                </div>

                <h3 className="mt-5 font-display text-2xl font-semibold text-navy-deep">
                  Request Received
                </h3>

                <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  Thank you, {form.name.split(" ")[0]}. Your appointment
                  request has been noted. Dr. Niranjana&apos;s team will call
                  you on{" "}
                  <span className="font-semibold text-foreground">
                    {form.phone}
                  </span>{" "}
                  shortly to confirm your consultation.
                </p>

                <button
                  onClick={() => {
                    setForm(initial);
                    setSubmitted(false);
                  }}
                  className="mt-7 rounded-full border border-border px-6 py-2.5 text-sm font-bold text-navy-deep transition-colors hover:border-teal hover:text-teal"
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <h3 className="font-display text-xl font-semibold text-navy-deep">
                  Request an Appointment
                </h3>

                <p className="mt-1 text-xs text-muted-foreground">
                  Fields marked * are required. Your details remain
                  confidential.
                </p>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold tracking-wide text-navy-deep uppercase">
                      Full Name *
                    </label>

                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      placeholder="Your name"
                      className={inputClass}
                      maxLength={100}
                    />

                    {errors.name && (
                      <p className="mt-1.5 text-xs font-medium text-destructive">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold tracking-wide text-navy-deep uppercase">
                      Phone Number *
                    </label>

                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                      className={inputClass}
                      maxLength={16}
                    />

                    {errors.phone && (
                      <p className="mt-1.5 text-xs font-medium text-destructive">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold tracking-wide text-navy-deep uppercase">
                      Email Address *
                    </label>

                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      placeholder="you@example.com"
                      className={inputClass}
                      maxLength={255}
                    />

                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-destructive">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold tracking-wide text-navy-deep uppercase">
                      Concern *
                    </label>

                    <select
                      value={form.concern}
                      onChange={(e) => update("concern", e.target.value)}
                      className={inputClass}
                    >
                      <option value="">Select your concern</option>

                      {concerns.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>

                    {errors.concern && (
                      <p className="mt-1.5 text-xs font-medium text-destructive">
                        {errors.concern}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-bold tracking-wide text-navy-deep uppercase">
                      Brief Description of Your Condition *
                    </label>

                    <textarea
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      placeholder="Symptoms, duration, previous reports or scans…"
                      rows={4}
                      className={`${inputClass} resize-none`}
                      maxLength={1000}
                    />

                    {errors.message && (
                      <p className="mt-1.5 text-xs font-medium text-destructive">
                        {errors.message}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-teal px-6 py-4 text-sm font-bold text-white shadow-lg shadow-teal/20 transition-all hover:bg-teal-bright hover:shadow-teal/35"
                >
                  <Send className="h-4 w-4" />
                  Request Appointment
                </button>

                <p className="mt-3 text-center text-[11px] text-muted-foreground">
                  By submitting, you agree to be contacted regarding your
                  appointment. No medical advice is given through this form.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}