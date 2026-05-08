import { FiArrowUpRight } from "react-icons/fi";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/Card";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

const projects = [
  {
    title: "SaaS Analytics Dashboard",
    summary: "A modular dashboard layout with chart zones, sticky filters, and polished empty states.",
    stack: ["React", "Tailwind", "TypeScript"],
  },
  {
    title: "Studio Portfolio Platform",
    summary: "Editorial-style case study pages with reusable content blocks and motion-ready sections.",
    stack: ["Vite", "Design Tokens", "Responsive UI"],
  },
  {
    title: "Hiring Funnel Workspace",
    summary: "An internal tool concept focused on speed, clarity, and multi-step action flows.",
    stack: ["Components", "Forms", "Accessibility"],
  },
];

export function ProjectsSection() {
  return (
    <SectionWrapper
      id="projects"
      eyebrow="Projects"
      title="Sections and cards are ready for real portfolio content."
      description="Swap the placeholder entries below with your own projects and you already have a consistent layout, CTA treatment, and token-driven styling."
    >
      <div className="grid gap-5 lg:grid-cols-3">
        {projects.map((project, index) => (
          <MotionReveal key={project.title} delay={0.08 * index}>
            <Card className="h-full">
              <CardHeader>
                <Badge variant="outline" className="mb-4 w-fit">
                  Featured build
                </Badge>
                <CardTitle>{project.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-7 text-muted-foreground">{project.summary}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <Badge key={item} variant="secondary">
                      {item}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild variant="ghost" className="px-0 text-brand-700 hover:bg-transparent">
                  <a href="#contact">
                    Discuss this style
                    <FiArrowUpRight className="size-4" />
                  </a>
                </Button>
              </CardFooter>
            </Card>
          </MotionReveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
