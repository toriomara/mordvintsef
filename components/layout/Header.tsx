"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, ChevronDown, Search } from "lucide-react";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { SearchModal } from "@/components/layout/SearchModal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { GENERAL_PRACTICE_AREAS, CRIMINAL_PRACTICE_AREAS } from "@/lib/practice-areas";

const navLinks = [
  { href: "/services", label: "Услуги" },
  { href: "/prices", label: "Стоимость" },
  { href: "/about", label: "Об\u00A0адвокате" },
  { href: "/cases", label: "Судебные дела" },
  { href: "/blog", label: "Блог" },
  { href: "/contacts", label: "Контакты" },
];

function PracticeDropdown({
  pathname,
  onDark,
}: {
  pathname: string;
  onDark: boolean;
}) {
  const [open, setOpen] = useState(false);
  const isPracticeActive = pathname.startsWith("/practice");

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex items-center gap-1 px-2.5 py-2 text-[12px] font-normal tracking-[0.04em] transition-colors",
          onDark
            ? isPracticeActive
              ? "text-[#C9A96E]"
              : "text-white/80 hover:text-white"
            : isPracticeActive
              ? "text-accent"
              : "text-foreground/75 hover:text-foreground",
        )}
      >
        Направления
        <ChevronDown
          className={cn(
            "w-3.5 h-3.5 transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.14 }}
            className="absolute top-full right-0 pt-2 z-50"
          >
            <div className="w-[500px] bg-card text-card-foreground border border-border rounded-sm shadow-2xl overflow-hidden">
              <Link
                href="/practice"
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center justify-between px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] border-b border-border transition-colors",
                  pathname === "/practice"
                    ? "text-accent bg-muted/40"
                    : "text-foreground/85 hover:bg-muted/50",
                )}
              >
                Все направления практики
                <span className="text-accent">→</span>
              </Link>
              <div className="grid grid-cols-2 divide-x divide-border">
                <div className="py-2.5">
                  <div className="px-5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    Общие направления
                  </div>
                  {GENERAL_PRACTICE_AREAS.map((area) => (
                    <Link
                      key={area.slug}
                      href={`/practice/${area.slug}`}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "block px-5 py-1.5 text-[13px] transition-colors",
                        pathname === `/practice/${area.slug}`
                          ? "text-accent font-medium"
                          : "text-foreground/75 hover:text-foreground hover:bg-muted/50",
                      )}
                    >
                      {area.title}
                    </Link>
                  ))}
                </div>
                <div className="py-2.5">
                  <div className="px-5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    Уголовная защита
                  </div>
                  {CRIMINAL_PRACTICE_AREAS.map((area) => (
                    <Link
                      key={area.slug}
                      href={`/practice/${area.slug}`}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "block px-5 py-1.5 text-[13px] transition-colors",
                        pathname === `/practice/${area.slug}`
                          ? "text-accent font-medium"
                          : "text-foreground/75 hover:text-foreground hover:bg-muted/50",
                      )}
                    >
                      {area.title}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobilePracticeOpen, setMobilePracticeOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // On the homepage before scroll, header floats transparently over the dark Hero.
  const isHome = pathname === "/";
  const onDark = isHome && !isScrolled && !mobileOpen;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobilePracticeOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        onDark
          ? "bg-transparent border-b border-white/10"
          : "bg-background/95 backdrop-blur-md border-b border-border",
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="На главную">
            {onDark ? (
              <img
                src="/logo/logo-white.svg"
                alt="Адвокат Мордвинцев Р.Ф."
                className="w-[165px] md:w-[195px] lg:w-[230px]"
              />
            ) : (
              <>
                <img
                  src="/logo/logo.svg"
                  alt="Адвокат Мордвинцев Р.Ф."
                  className="dark:hidden w-[165px] md:w-[195px] lg:w-[230px]"
                />
                <img
                  src="/logo/logo-white.svg"
                  alt="Адвокат Мордвинцев Р.Ф."
                  className="hidden dark:block w-[165px] md:w-[195px] lg:w-[230px]"
                />
              </>
            )}
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-2.5 py-2 text-[12px] font-normal tracking-[0.04em] transition-colors",
                    onDark
                      ? active
                        ? "text-[#C9A96E]"
                        : "text-white/80 hover:text-white"
                      : active
                        ? "text-accent"
                        : "text-foreground/75 hover:text-foreground",
                  )}
                >
                  {link.label}
                  {active && (
                    <span
                      className={cn(
                        "absolute left-3 right-3 -bottom-[1px] h-[1px]",
                        onDark ? "bg-[#C9A96E]" : "bg-accent",
                      )}
                    />
                  )}
                </Link>
              );
            })}
            <PracticeDropdown pathname={pathname} onDark={onDark} />
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className={cn(
                "hidden lg:flex p-2 rounded-sm transition-colors",
                onDark
                  ? "text-white/75 hover:text-white hover:bg-white/10"
                  : "text-foreground/70 hover:text-foreground hover:bg-muted",
              )}
              aria-label="Поиск"
            >
              <Search className="w-4 h-4" />
            </button>
            <span
              className={cn(
                "hidden lg:block",
                onDark && "[&_button]:text-white/80 [&_button:hover]:bg-white/10 [&_button:hover]:text-white",
              )}
            >
              <ThemeToggle />
            </span>
            <a
              href="tel:+79608670139"
              className={cn(
                "inline-flex items-center gap-2 h-9 px-3 rounded-sm text-[13px] font-medium tabular-nums border transition-colors",
                onDark
                  ? "border-white/25 text-white hover:border-[#C9A96E] hover:text-[#C9A96E]"
                  : "border-border text-foreground hover:border-accent hover:text-accent",
              )}
            >
              <Phone className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">+7 (960) 867-01-39</span>
            </a>

            {/* Mobile menu button */}
            <button
              type="button"
              className={cn(
                "lg:hidden p-2 rounded-sm transition-colors",
                onDark
                  ? "text-white hover:bg-white/10"
                  : "text-foreground hover:bg-muted",
              )}
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Меню"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      <SearchModal open={searchOpen} onOpenChange={setSearchOpen} />

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-background border-b border-border overflow-hidden max-h-[85vh] overflow-y-auto"
          >
            <nav className="container mx-auto px-4 py-4 flex flex-col">
              <div className="flex items-center gap-2 pb-3 mb-2 border-b border-border">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setSearchOpen(true);
                  }}
                  className="flex items-center gap-2 flex-1 px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Search className="w-4 h-4" />
                  Поиск по сайту
                </button>
                <ThemeToggle />
              </div>

              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-3 py-3 text-sm font-medium border-b border-border/60 transition-colors",
                    pathname === link.href ? "text-accent" : "text-foreground/85 hover:text-foreground",
                  )}
                >
                  {link.label}
                </Link>
              ))}

              <button
                type="button"
                onClick={() => setMobilePracticeOpen((v) => !v)}
                className={cn(
                  "flex items-center justify-between px-3 py-3 text-sm font-medium border-b border-border/60 text-left transition-colors",
                  pathname.startsWith("/practice") ? "text-accent" : "text-foreground/85",
                )}
              >
                Направления
                <ChevronDown
                  className={cn("w-4 h-4 transition-transform", mobilePracticeOpen && "rotate-180")}
                />
              </button>
              <AnimatePresence>
                {mobilePracticeOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.15 }}
                    className="overflow-hidden pl-4 border-b border-border/60 pb-2"
                  >
                    <Link
                      href="/practice"
                      className="block px-3 py-2 text-xs font-semibold uppercase tracking-wider text-accent"
                    >
                      Все направления →
                    </Link>
                    <div className="px-3 pt-2 pb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                      Общие направления
                    </div>
                    {GENERAL_PRACTICE_AREAS.map((area) => (
                      <Link
                        key={area.slug}
                        href={`/practice/${area.slug}`}
                        className="block px-3 py-1.5 text-sm text-foreground/75 hover:text-foreground"
                      >
                        {area.title}
                      </Link>
                    ))}
                    <div className="px-3 pt-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                      Уголовная защита
                    </div>
                    {CRIMINAL_PRACTICE_AREAS.map((area) => (
                      <Link
                        key={area.slug}
                        href={`/practice/${area.slug}`}
                        className="block px-3 py-1.5 text-sm text-foreground/75 hover:text-foreground"
                      >
                        {area.title}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              <Button asChild variant="gold" size="lg" className="mt-4 w-full">
                <Link href="/contacts">Записаться на консультацию</Link>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
