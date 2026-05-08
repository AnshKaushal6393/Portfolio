import { useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";

import { Button } from "@/components/ui/Button";
import { useMobileMenu } from "@/hooks/useMobileMenu";
import { cn } from "@/lib/utils";

export type NavItem = {
  href: string;
  label: string;
};

type NavbarProps = {
  items: NavItem[];
};

export function Navbar({ items }: NavbarProps) {
  const { isOpen, closeMenu, toggleMenu } = useMobileMenu();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        closeMenu();
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [closeMenu]);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <a
          href="#hero"
          className="text-lg font-semibold tracking-[0.24em] text-foreground transition hover:text-brand-700"
        >
          ANSH
        </a>

        <div className="hidden items-center gap-2 md:flex">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition hover:bg-surface hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
          <Button asChild size="sm">
            <a href="#contact">Let&apos;s Talk</a>
          </Button>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={toggleMenu}
        >
          {isOpen ? <FiX className="size-5" /> : <FiMenu className="size-5" />}
        </Button>
      </nav>

      <div
        className={cn(
          "overflow-hidden border-t border-border/60 bg-background/95 transition-[max-height,opacity] duration-300 md:hidden",
          isOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-4">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-2xl px-4 py-3 text-sm font-medium text-foreground transition hover:bg-surface"
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
          <Button asChild className="mt-2 w-full">
            <a href="#contact" onClick={closeMenu}>
              Let&apos;s Talk
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
