import { FiLayers, FiZap, FiTrendingUp } from "react-icons/fi";

import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

const strengths = [
  {
    title: "Design systems",
    description: "Reusable UI primitives built for consistency, speed, and clean handoff.",
    icon: FiLayers,
  },
  {
    title: "Fast experiences",
    description: "Performance-aware frontends with responsive layouts and accessible interactions.",
    icon: FiZap,
  },
  {
    title: "Product thinking",
    description: "Interfaces shaped around outcomes, clarity, and momentum for real users.",
    icon: FiTrendingUp,
  },
];

export function AboutSection() {
  return (
    <SectionWrapper
      id="about"
      eyebrow="About"
      title="A frontend foundation that is polished, scalable, and ready to grow."
      description="This starter is organized for component reuse from day one, with stable tokens, responsive sections, and a UI layer you can expand without rewriting the basics."
    >
      <div className="grid gap-5 md:grid-cols-3">
        {strengths.map((item, index) => {
          const Icon = item.icon;

          return (
            <MotionReveal key={item.title} delay={0.08 * index}>
              <Card className="h-full">
                <CardHeader>
                  <Badge variant="secondary" className="mb-4 w-fit">
                    <Icon className="mr-2 size-3.5" />
                    Core strength
                  </Badge>
                  <CardTitle>{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-7 text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            </MotionReveal>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
