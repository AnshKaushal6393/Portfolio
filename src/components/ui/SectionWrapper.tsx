import type { HTMLAttributes, ReactNode } from "react";

import { MotionReveal } from "@/components/ui/MotionReveal";
import { cn } from "@/lib/utils";

type SectionWrapperProps = HTMLAttributes<HTMLElement> & {
  eyebrow?: string;
  title?: string;
  description?: string;
  children: ReactNode;
};

export function SectionWrapper({
  children,
  className,
  description,
  eyebrow,
  id,
  title,
  ...props
}: SectionWrapperProps) {
  return (
    <section id={id} className={cn("scroll-mt-24 px-5 py-16 md:px-8 md:py-24", className)} {...props}>
      <div className="mx-auto max-w-6xl">
        {(eyebrow || title || description) && (
          <MotionReveal className="mb-12 max-w-3xl">
            {eyebrow ? (
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-brand-700">
                {eyebrow}
              </p>
            ) : null}
            {title ? (
              <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
                {title}
              </h2>
            ) : null}
            {description ? (
              <p className="mt-4 text-base leading-8 text-muted-foreground md:text-lg">
                {description}
              </p>
            ) : null}
          </MotionReveal>
        )}
        {children}
      </div>
    </section>
  );
}
