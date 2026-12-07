"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone } from "lucide-react";
import { cn } from "cn";

import type { Brand, Service } from "@/lib/schemas/content";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ButtonLink } from "@/components/shared/button-link";
import { Icon } from "@/components/shared/icon";
import { Logo } from "@/components/shared/logo";

const companyLinks = [
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const linkClass =
  "inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground";
const activeClass = "bg-brand-navy-50 text-brand-navy-800 hover:bg-brand-navy-50 hover:text-brand-navy-800";

export function SiteNav({
  brand,
  services,
}: {
  brand: Brand;
  services: Pick<Service, "slug" | "title" | "tagline" | "icon">[];
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu after navigating (state adjusted during render, no effect needed).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
  }

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  const servicesActive = pathname.startsWith("/services");
  const telHref = brand.phone ? `tel:${brand.phone.replace(/[^\d+]/g, "")}` : "";

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-white/85 backdrop-blur-md transition-[box-shadow,border-color] duration-200",
        scrolled ? "border-border shadow-soft" : "border-transparent",
      )}
    >
      <div className="container-x flex h-[76px] items-center justify-between gap-4">
        <Link href="/" aria-label={`${brand.name} — home`} className="shrink-0 rounded-lg">
          <Logo src={brand.logo} alt={brand.name} priority />
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main">
          <Link href="/" className={cn(linkClass, isActive("/") && activeClass)}>
            Home
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger
              openOnHover
              delay={150}
              closeDelay={200}
              render={<button type="button" className={cn(linkClass, servicesActive && activeClass)} />}
            >
              Services
              <ChevronDown className="size-3.5 opacity-70" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" sideOffset={10} className="w-[300px] rounded-2xl p-2 shadow-lift">
              {services.map((service) => (
                <DropdownMenuItem
                  key={service.slug}
                  render={<Link href={`/services/${service.slug}`} />}
                  className="items-start gap-3 rounded-xl px-3 py-2.5 hover:bg-brand-navy-50 focus:bg-brand-navy-50"
                >
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-navy-50 text-brand-navy-700">
                    <Icon name={service.icon} className="size-[18px]" />
                  </span>
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="font-medium text-foreground">{service.title}</span>
                    <span className="line-clamp-1 text-xs text-muted-foreground">{service.tagline}</span>
                  </span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {companyLinks.map((link) => (
            <Link key={link.href} href={link.href} className={cn(linkClass, isActive(link.href) && activeClass)}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {telHref && (
            <a
              href={telHref}
              className="inline-flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium text-foreground transition-colors hover:text-brand-navy-700"
            >
              <Phone className="size-4 text-brand-sky-600" aria-hidden="true" />
              {brand.phone}
            </a>
          )}
          <ButtonLink href="/contact">Get started</ButtonLink>
        </div>

        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger
            render={<Button variant="outline" size="icon-lg" className="lg:hidden" aria-label="Open menu" />}
          >
            <Menu />
          </SheetTrigger>
          <SheetContent side="right" className="w-[88vw] max-w-sm gap-0 p-0">
            <SheetHeader className="border-b p-5">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <Link href="/" onClick={() => setMenuOpen(false)} aria-label={`${brand.name} — home`}>
                <Logo src={brand.logo} alt={brand.name} />
              </Link>
            </SheetHeader>

            <nav className="flex flex-col gap-1 p-4" aria-label="Mobile">
              <SheetClose render={<Link href="/" />}>
                <MobileLink active={isActive("/")}>Home</MobileLink>
              </SheetClose>

              <p className="px-3 pt-3 pb-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Services
              </p>
              {services.map((service) => (
                <SheetClose key={service.slug} render={<Link href={`/services/${service.slug}`} />}>
                  <MobileLink active={pathname === `/services/${service.slug}`}>
                    <span className="flex size-9 items-center justify-center rounded-lg bg-brand-navy-50 text-brand-navy-700">
                      <Icon name={service.icon} className="size-[18px]" />
                    </span>
                    {service.title}
                  </MobileLink>
                </SheetClose>
              ))}

              {companyLinks.map((link) => (
                <SheetClose key={link.href} render={<Link href={link.href} />}>
                  <MobileLink active={isActive(link.href)}>{link.label}</MobileLink>
                </SheetClose>
              ))}
            </nav>

            <div className="mt-auto border-t p-5">
              <SheetClose
                nativeButton={false}
                render={<Link href="/contact" className={cn(buttonVariants({ size: "lg" }), "w-full")} />}
              >
                Get started
              </SheetClose>
              {telHref && (
                <a href={telHref} className="mt-3 flex items-center justify-center gap-2 text-sm font-medium">
                  <Phone className="size-4 text-brand-sky-600" aria-hidden="true" />
                  {brand.phone}
                </a>
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

function MobileLink({ active, children }: { active: boolean; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "flex items-center gap-3 rounded-xl px-3 py-3 text-base font-medium text-foreground",
        active && "bg-brand-navy-50 text-brand-navy-800",
      )}
    >
      {children}
    </span>
  );
}
