import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { brainTreatments, spineTreatments } from "@/lib/treatments";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkCls =
    "text-sm font-medium text-primary-foreground/75 transition-colors hover:text-teal-bright";

  const groups = [
    { label: "Brain Treatments", base: "/brain-treatments", items: brainTreatments },
    { label: "Spine Treatments", base: "/spine-treatments", items: spineTreatments },
  ] as const;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy-deep/95 shadow-lg shadow-navy-deep/30 backdrop-blur"
          : "bg-navy-deep"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" className="group flex items-center gap-3">
          <div className="leading-tight">
            <p className="font-display text-base font-semibold tracking-wide text-primary-foreground sm:text-lg">
              Dr. Niranjana Rajagopal
            </p>
            <p className="text-[10px] font-semibold tracking-[0.28em] text-teal-bright uppercase sm:text-[11px]">
              MBBS, MS, MCh · Neurosurgeon
            </p>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          <Link to="/" className={linkCls}>
            Home
          </Link>
          <Link to="/about" className={linkCls}>
            About
          </Link>

          {groups.map((g) => (
            <div key={g.label} className="group relative">
              <button
                type="button"
                className={`inline-flex items-center gap-1 ${linkCls}`}
              >
                {g.label}
                <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
              </button>
              <div className="invisible absolute top-full left-1/2 z-50 w-80 -translate-x-1/2 pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                <div className="overflow-hidden rounded-2xl border border-border bg-card p-2 shadow-2xl shadow-navy-deep/20">
                  {g.items.map((t) => (
                    <Link
                      key={t.slug}
                      to={`${g.base}/$slug`}
                      params={{ slug: t.slug }}
                      className="block rounded-xl px-3 py-2 text-sm font-medium text-navy-deep transition-colors hover:bg-teal-soft hover:text-teal"
                    >
                      {t.title}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}

          <Link to="/paediatric-neurosurgery" className={linkCls}>
            Paediatric Neurosurgery
          </Link>
          <Link to="/contact" className={linkCls}>
            Contact Us
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-teal px-5 py-2.5 text-sm font-bold text-white transition-all hover:bg-teal-bright"
          >
            <Phone className="h-4 w-4" />
            Book Consultation
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="rounded-md p-2 text-primary-foreground lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="max-h-[80vh] overflow-y-auto border-t border-primary-foreground/10 bg-navy-deep px-4 pt-2 pb-6 lg:hidden">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="block border-b border-primary-foreground/5 py-3 text-sm font-medium text-primary-foreground/80"
          >
            Home
          </Link>
          <Link
            to="/about"
            onClick={() => setOpen(false)}
            className="block border-b border-primary-foreground/5 py-3 text-sm font-medium text-primary-foreground/80"
          >
            About
          </Link>

          {groups.map((g) => (
            <div key={g.label} className="border-b border-primary-foreground/5">
              <button
                type="button"
                onClick={() =>
                  setMobileGroup(mobileGroup === g.label ? null : g.label)
                }
                className="flex w-full items-center justify-between py-3 text-sm font-medium text-primary-foreground/80"
              >
                {g.label}
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileGroup === g.label ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileGroup === g.label && (
                <div className="pb-3 pl-3">
                  {g.items.map((t) => (
                    <Link
                      key={t.slug}
                      to={`${g.base}/$slug`}
                      params={{ slug: t.slug }}
                      onClick={() => setOpen(false)}
                      className="block py-2 text-sm text-primary-foreground/65 hover:text-teal-bright"
                    >
                      {t.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          <Link
            to="/paediatric-neurosurgery"
            onClick={() => setOpen(false)}
            className="block border-b border-primary-foreground/5 py-3 text-sm font-medium text-primary-foreground/80"
          >
            Paediatric Neurosurgery
          </Link>
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="block border-b border-primary-foreground/5 py-3 text-sm font-medium text-primary-foreground/80"
          >
            Contact Us
          </Link>
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal px-5 py-3 text-sm font-bold text-white"
          >
            <Phone className="h-4 w-4" />
            Book Consultation
          </Link>
        </nav>
      )}
    </header>
  );
}
