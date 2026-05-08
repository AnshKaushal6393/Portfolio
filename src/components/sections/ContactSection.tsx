import { FiArrowUpRight, FiMail } from "react-icons/fi";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

export function ContactSection() {
  return (
    <SectionWrapper
      id="contact"
      eyebrow="Contact"
      title="Have an idea, a role, or a product that needs a sharper frontend?"
      description="This section is already wired for smooth navigation, so it can become your real contact block or CTA area with minimal editing."
    >
      <MotionReveal>
        <Card className="overflow-hidden">
          <CardHeader className="gap-4 border-b border-border/70 bg-surface/70 md:flex-row md:items-center md:justify-between">
            <div>
              <Badge className="mb-3">Available for freelance and full-time roles</Badge>
              <CardTitle>Let&apos;s build something memorable.</CardTitle>
            </div>
            <Button asChild>
              <a href="mailto:hello@ansh.dev">
                Email me
                <FiArrowUpRight className="size-4" />
              </a>
            </Button>
          </CardHeader>
          <CardContent className="grid gap-6 py-8 md:grid-cols-[auto_1fr] md:items-center">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
              <FiMail className="size-6" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-muted-foreground">
                Preferred contact
              </p>
              <a
                href="mailto:hello@ansh.dev"
                className="mt-2 inline-block text-xl font-semibold text-foreground transition hover:text-brand-700"
              >
                hello@ansh.dev
              </a>
            </div>
          </CardContent>
        </Card>
      </MotionReveal>
    </SectionWrapper>
  );
}
