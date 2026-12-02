import { ArrowLeft } from "lucide-react";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-bg-dark)] text-white min-h-[70vh] flex items-center py-20">
      <div
        className="pointer-events-none absolute inset-0 bg-arch-grid opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[280px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.14)_0%,rgba(6,8,31,0)_70%)] blur-2xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="text-7xl sm:text-8xl font-extrabold font-mono text-gold-gradient tracking-tight">
          404
        </div>
        <h1 className="mt-4 text-2xl sm:text-4xl font-bold tracking-tight">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[var(--color-text-muted-dark)] max-w-xl mx-auto leading-relaxed">
          The page or service route you requested could not be located. Use the
          navigation below to explore RK VNEXA&apos;s 21 business divisions,
          government funding schemes, or cyber security unit.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button href="/" variant="primary" size="md">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Button>
          <Button href="/services" variant="outline" size="md">
            Explore Services
          </Button>
          <Button href="/schemes" variant="outline" size="md">
            Govt Schemes
          </Button>
          <Button href="/cyber-security" variant="outline" size="md">
            Cyber Security
          </Button>
        </div>
      </div>
    </section>
  );
}

