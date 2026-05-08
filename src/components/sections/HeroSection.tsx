import { FiArrowRight, FiDownload } from "react-icons/fi";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

import { heroVisual } from "@/assets";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { useTypewriter } from "@/hooks/useTypewriter";

export function HeroSection() {
  const role = useTypewriter([
    "Full Stack Developer",
    "MERN Stack Developer",
    "Full Stack Engineer",
  ]);

  return (
    <SectionWrapper id="hero" className="pt-14 md:pt-20">
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <MotionReveal>
          <h1 className="hero-name max-w-4xl text-balance text-6xl font-extrabold tracking-[-0.08em] text-foreground sm:text-7xl md:text-8xl lg:text-[6.75rem]">
            Ansh <span className="text-brand-700">Kaushal</span>
          </h1>
          <div className="mt-5 flex min-h-10 items-center">
            <p className="typewriter text-lg font-semibold text-slate-700 md:text-2xl">
              <span className="sr-only">
                Roles: Full Stack Developer, MERN Stack Developer, Full Stack Engineer
              </span>
              <span aria-hidden="true">{role}</span>
              <span aria-hidden="true" className="typewriter-caret" />
            </p>
          </div>
          <p className="mt-4 max-w-xl text-lg leading-8 text-muted-foreground">
            Building full-stack apps that solve real problems.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a href="#projects">
                View Projects
                <FiArrowRight className="size-4" />
              </a>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <a href="/resume.pdf" download>
                Download Resume
                <FiDownload className="size-4" />
              </a>
            </Button>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <a
              href="https://github.com/AnshKaushal6393"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="social-chip"
            >
              <FaGithub className="size-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/ansh-kaushal-8365501a2/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="social-chip"
            >
              <FaLinkedinIn className="size-5" />
            </a>
          </div>
        </MotionReveal>

        <MotionReveal delay={0.12} y={32}>
          <Card className="relative overflow-hidden border-white/70 bg-white/90 shadow-soft">
            <div className="absolute inset-x-0 top-0 h-32 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.18),_transparent_68%)]" />
            <CardContent className="relative p-5 md:p-8">
              <img
                src={heroVisual}
                alt="Portfolio dashboard preview"
                className="rounded-[calc(var(--radius)-0.25rem)] border border-border/70 object-cover shadow-card"
              />
            </CardContent>
          </Card>
        </MotionReveal>
      </div>
    </SectionWrapper>
  );
}
