import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { Navbar } from "@/components/home/Navbar";
import { Footer } from "@/components/home/Footer";
import { Reveal } from "@/components/Reveal";

type Crumb = { label: string; to?: string };

export function PageShell({
  eyebrow,
  title,
  subtitle,
  crumbs = [],
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  crumbs?: Crumb[];
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <section className="dotgrid bg-navy-deep pt-32 pb-16 lg:pt-40 lg:pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <p className="text-xs font-bold tracking-[0.28em] text-teal-bright uppercase">
                {eyebrow}
              </p>
              <h1 className="mt-4 max-w-4xl font-display text-3xl font-semibold text-primary-foreground sm:text-4xl lg:text-5xl">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-primary-foreground/70">
                  {subtitle}
                </p>
              )}
              <nav className="mt-8 flex flex-wrap items-center gap-2 text-xs text-primary-foreground/55">
                <Link to="/" className="hover:text-teal-bright">
                  Home
                </Link>
                {crumbs.map((c) => (
                  <span key={c.label} className="flex items-center gap-2">
                    <ChevronRight className="h-3 w-3" />
                    {c.to ? (
                      <Link to={c.to} className="hover:text-teal-bright">
                        {c.label}
                      </Link>
                    ) : (
                      <span className="text-primary-foreground/80">{c.label}</span>
                    )}
                  </span>
                ))}
              </nav>
            </Reveal>
          </div>
        </section>
        {children}
      </main>
      <Footer />
    </div>
  );
}
