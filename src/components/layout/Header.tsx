"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { services } from "@/data/services";
import { mainNav } from "@/data/site-content";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

const AFFILIATE_DISCLOSURE_TEXT =
  "some links on this website is Affiliate links. we may earn a commission at no extra cost to you. Our content remains independent and research based";

export function Header() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [affiliateOpen, setAffiliateOpen] = useState(false);
  const [mobileAffiliateOpen, setMobileAffiliateOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const servicesRef = useRef<HTMLLIElement>(null);
  const affiliateRef = useRef<HTMLLIElement>(null);
  const affiliateCloseTimer = useRef<number | null>(null);
  const servicesMenuId = useId();
  const affiliateTooltipId = useId();
  const mobileAffiliateId = useId();
  const mobileMenuId = useId();

  const clearAffiliateTimer = () => {
    if (affiliateCloseTimer.current !== null) {
      window.clearTimeout(affiliateCloseTimer.current);
      affiliateCloseTimer.current = null;
    }
  };

  const openAffiliate = () => {
    clearAffiliateTimer();
    setAffiliateOpen(true);
  };

  const scheduleCloseAffiliate = () => {
    clearAffiliateTimer();
    affiliateCloseTimer.current = window.setTimeout(() => {
      setAffiliateOpen(false);
    }, 120);
  };

  useEffect(() => clearAffiliateTimer, []);

  // Header background on scroll.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const frame = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Close menus on Escape and on outside click.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setAffiliateOpen(false);
        setMobileAffiliateOpen(false);
        setMobileOpen(false);
      }
    };
    const onPointer = (e: PointerEvent) => {
      const target = e.target as Node;
      if (servicesRef.current && !servicesRef.current.contains(target)) setServicesOpen(false);
      if (affiliateRef.current && !affiliateRef.current.contains(target)) setAffiliateOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  // Prevent background scrolling while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeAll = () => {
    setMobileOpen(false);
    setServicesOpen(false);
    setAffiliateOpen(false);
    setMobileAffiliateOpen(false);
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || mobileOpen ? "border-b border-white/8 bg-navy-950/85 backdrop-blur-xl" : "bg-transparent",
      )}
    >
      <Container className="flex h-18 items-center justify-between gap-6 py-4">
        <Logo onClick={closeAll} />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) =>
              item.href === "/services" ? (
                <li key={item.href} ref={servicesRef} className="relative">
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-controls={servicesOpen ? servicesMenuId : undefined}
                    onClick={() => setServicesOpen((v) => !v)}
                    className={cn(
                      "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors hover:text-white xl:px-3.5",
                      isActive("/services") ? "text-white" : "text-muted",
                    )}
                  >
                    Services
                    <ChevronDown
                      aria-hidden="true"
                      className={cn("size-4 transition-transform", servicesOpen && "rotate-180")}
                    />
                  </button>
                  <AnimatePresence>
                    {servicesOpen ? (
                      <motion.div
                        id={servicesMenuId}
                        initial={reduce ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduce ? undefined : { opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-1/2 top-full mt-3 w-[min(44rem,90vw)] -translate-x-1/2 rounded-2xl border border-white/10 bg-navy-900/95 p-3 shadow-2xl shadow-black/40 backdrop-blur-xl"
                      >
                        <ul className="grid grid-cols-2 gap-1">
                          {services.map((s) => {
                            const Icon = s.icon;
                            return (
                              <li key={s.slug}>
                                <Link
                                  href={`/services/${s.slug}`}
                                  onClick={closeAll}
                                  className="flex gap-3 rounded-xl p-3 transition-colors hover:bg-white/5"
                                >
                                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-blue/10 text-brand-sky">
                                    <Icon aria-hidden="true" className="size-4.5" />
                                  </span>
                                  <span>
                                    <span className="block text-sm font-semibold text-white">{s.name}</span>
                                    <span className="mt-0.5 line-clamp-1 block text-xs text-subtle">{s.short}</span>
                                  </span>
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                        <Link
                          href="/services"
                          onClick={closeAll}
                          className="mt-2 flex items-center justify-between rounded-xl border-t border-white/8 px-3 pt-3 pb-1 text-sm font-medium text-brand-sky hover:text-white"
                        >
                          View all services
                          <ArrowRight aria-hidden="true" className="size-4" />
                        </Link>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors hover:text-white xl:px-3.5",
                      isActive(item.href) ? "text-white" : "text-muted",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
            <li
              ref={affiliateRef}
              className="relative"
              onMouseEnter={openAffiliate}
              onMouseLeave={scheduleCloseAffiliate}
              onFocus={openAffiliate}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  setAffiliateOpen(false);
                }
              }}
            >
              <button
                type="button"
                aria-expanded={affiliateOpen}
                aria-controls={affiliateOpen ? affiliateTooltipId : undefined}
                onClick={() => setAffiliateOpen((v) => !v)}
                className={cn(
                  "whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors hover:bg-white/8 hover:text-white xl:px-3.5",
                  affiliateOpen ? "bg-white/10 text-white" : "text-muted",
                )}
              >
                Affiliate
              </button>
              <AnimatePresence>
                {affiliateOpen ? (
                  <motion.div
                    id={affiliateTooltipId}
                    role="tooltip"
                    initial={reduce ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: 6 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-3"
                  >
                    <div className="relative rounded-2xl border border-white/10 bg-navy-900/95 px-4 py-3.5 text-left text-sm leading-relaxed text-ink shadow-2xl shadow-black/50 backdrop-blur-xl">
                      <span
                        aria-hidden="true"
                        className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rotate-45 border-t border-l border-white/10 bg-navy-900"
                      />
                      <p className="relative">{AFFILIATE_DISCLOSURE_TEXT}</p>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <ButtonLink href="/contact">Contact us</ButtonLink>
          </div>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-white/10 text-white lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls={mobileOpen ? mobileMenuId : undefined}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            id={mobileMenuId}
            aria-label="Mobile"
            initial={reduce ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduce ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-white/8 lg:hidden"
          >
            <Container className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto py-6">
              <ul className="space-y-1">
                {mainNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeAll}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className="block rounded-xl px-3 py-3 text-base font-medium text-white hover:bg-white/5"
                    >
                      {item.label}
                    </Link>
                    {item.href === "/services" ? (
                      <ul className="mb-2 ml-3 grid grid-cols-1 gap-0.5 border-l border-white/10 pl-3 sm:grid-cols-2">
                        {services.map((s) => (
                          <li key={s.slug}>
                            <Link
                              href={`/services/${s.slug}`}
                              onClick={closeAll}
                              className="block rounded-lg px-3 py-2 text-sm text-muted hover:bg-white/5 hover:text-white"
                            >
                              {s.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    aria-expanded={mobileAffiliateOpen}
                    aria-controls={mobileAffiliateOpen ? mobileAffiliateId : undefined}
                    onClick={() => setMobileAffiliateOpen((v) => !v)}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-base font-medium text-white hover:bg-white/5"
                  >
                    Affiliate
                    <ChevronDown
                      aria-hidden="true"
                      className={cn("size-4 text-muted transition-transform", mobileAffiliateOpen && "rotate-180")}
                    />
                  </button>
                  {mobileAffiliateOpen ? (
                    <div
                      id={mobileAffiliateId}
                      role="tooltip"
                      className="mx-3 mb-2 rounded-xl border border-white/10 bg-navy-900/80 px-4 py-3 text-sm leading-relaxed text-muted"
                    >
                      {AFFILIATE_DISCLOSURE_TEXT}
                    </div>
                  ) : null}
                </li>
              </ul>
              <ButtonLink href="/contact" onClick={closeAll} size="lg" className="mt-6 w-full">
                Contact us
              </ButtonLink>
            </Container>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
