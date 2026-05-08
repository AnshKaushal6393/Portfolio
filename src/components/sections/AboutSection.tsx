import { FiBookOpen, FiCalendar, FiCode, FiMapPin } from "react-icons/fi";

import { profilePhoto } from "@/assets";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

const facts = [
  {
    label: "Location",
    value: "Ghaziabad, India",
    icon: FiMapPin,
  },
  {
    label: "College",
    value: "KIET Group of Institutions",
    icon: FiBookOpen,
  },
  {
    label: "Year",
    value: "Final Year — B.Tech CSE",
    icon: FiCalendar,
  },
  {
    label: "Stack",
    value: "Full Stack · React · Node.js",
    icon: FiCode,
  },
];

export function AboutSection() {
  return (
    <SectionWrapper
      id="about"
      eyebrow="About Me"
      title="I build practical products with clean full-stack architecture and thoughtful UI."
      description="I&apos;m Ansh Kaushal, a final-year CSE student at KIET Ghaziabad who started coding in my first year and quickly realised I cared less about writing code and more about shipping things people actually use. That obsession led to a patented student platform, a bilingual PWA serving 50+ real users, 20+ hackathons, and a deep love for full-stack web development. I don&apos;t just build features, I build products from database to deployment."
    >
      <div className="grid items-center gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
        <MotionReveal className="mx-auto w-full max-w-md lg:max-w-none" y={28}>
          <div className="relative">
            <div className="absolute inset-6 rounded-[2rem] bg-brand-200/60 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-brand-200/80 bg-white/80 p-4 shadow-soft backdrop-blur">
              <div className="rounded-[1.6rem] border-4 border-brand-500/70 bg-[linear-gradient(145deg,rgba(224,231,255,0.95),rgba(248,250,252,0.98))] p-4">
                <div className="profile-shell relative aspect-[4/5] overflow-hidden rounded-[1.3rem] bg-slate-100">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(129,140,248,0.28),transparent_34%),radial-gradient(circle_at_80%_24%,rgba(191,219,254,0.32),transparent_26%)]" />
                  <img
                    src={profilePhoto}
                    alt="Ansh Kaushal portrait"
                    className="relative z-10 h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 z-20 h-40 bg-[linear-gradient(180deg,transparent,rgba(15,23,42,0.16))]" />
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>

        <div>
          <MotionReveal y={24}>
            <Badge className="mb-5">Developer Snapshot</Badge>
            <p className="max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
              I started coding in my first year, but what kept me hooked was seeing something I
              built solve a real problem for real people. Today, I enjoy building full-stack web
              products end to end, from database design and APIs to polished frontend experiences
              and deployment.
            </p>
          </MotionReveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {facts.map((fact, index) => {
              const Icon = fact.icon;

              return (
                <MotionReveal key={fact.label} delay={0.08 * index} y={20}>
                  <Card className="h-full border-white/70 bg-white/78">
                    <CardContent className="flex items-start gap-4 p-5">
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
                        <Icon className="size-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                          {fact.label}
                        </p>
                        <p className="mt-2 text-base font-semibold text-foreground">
                          {fact.value}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
