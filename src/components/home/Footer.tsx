import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { brainTreatments, spineTreatments } from "@/lib/treatments";


export function Footer() {
  return (
    <footer className="border-t border-primary-foreground/10 bg-navy-deep text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_1fr_1fr_1fr] lg:px-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3">
          
            <div className="leading-tight">
              <p className="font-display text-lg font-semibold">
                Dr. Niranjana Rajagopal
              </p>
              <p className="text-[10px] font-semibold tracking-[0.28em] text-teal-bright uppercase">
                MBBS, MS, MCh · Neurosurgeon
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-primary-foreground/60">
            President's Gold Medalist neurosurgeon offering advanced brain,
            spine and paediatric neurosurgery with 15+ years of experience and
            3,000+ successful surgeries.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-xs font-bold tracking-[0.22em] text-teal-bright uppercase">
            Quick Links
          </h3>
          <ul className="mt-5 space-y-2.5">
            <li>
              <Link
                to="/"
                className="text-sm text-primary-foreground/65 transition-colors hover:text-teal-bright"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="text-sm text-primary-foreground/65 transition-colors hover:text-teal-bright"
              >
                About Dr. Niranjana
              </Link>
            </li>
            <li>
              <Link
                to="/paediatric-neurosurgery"
                className="text-sm text-primary-foreground/65 transition-colors hover:text-teal-bright"
              >
                Paediatric Neurosurgery
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="text-sm text-primary-foreground/65 transition-colors hover:text-teal-bright"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Brain treatments */}
        <div>
          <h3 className="text-xs font-bold tracking-[0.22em] text-teal-bright uppercase">
            Brain Treatments
          </h3>
          <ul className="mt-5 space-y-2.5">
            {brainTreatments.map((t) => (
              <li key={t.slug}>
                <Link
                  to="/brain-treatments/$slug"
                  params={{ slug: t.slug }}
                  className="text-sm text-primary-foreground/65 transition-colors hover:text-teal-bright"
                >
                  {t.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Spine treatments */}
        <div>
          <h3 className="text-xs font-bold tracking-[0.22em] text-teal-bright uppercase">
            Spine Treatments
          </h3>
          <ul className="mt-5 space-y-2.5">
            {spineTreatments.map((t) => (
              <li key={t.slug}>
                <Link
                  to="/spine-treatments/$slug"
                  params={{ slug: t.slug }}
                  className="text-sm text-primary-foreground/65 transition-colors hover:text-teal-bright"
                >
                  {t.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>


        {/* Contact */}
        <div>
          <h3 className="text-xs font-bold tracking-[0.22em] text-teal-bright uppercase">
            Contact
          </h3>
          <ul className="mt-5 space-y-4 text-sm text-primary-foreground/65">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-bright" />
              <span>
                Bangalore Baptist Hospital, Hebbal, Bangalore – 560024
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-teal-bright" />
              <a href="tel:+916363308821" className="hover:text-teal-bright">
                +91 63633 08821
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-teal-bright" />
              <a
                href="mailto:niranjana.rajagopal@gmail.com"
                className="break-all hover:text-teal-bright"
              >
                niranjana.rajagopal@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-primary-foreground/45 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © 2026 Dr. Niranjana Rajagopal, MBBS, MS, MCh. All rights reserved.
          </p>
          <p>
            Karnataka Medical Council Reg. No. 85926 · Neurosurgeon, Bangalore
          </p>
        </div>
      </div>
    </footer>
  );
}
