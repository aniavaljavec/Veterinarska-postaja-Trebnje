import { Link, useLocation } from "wouter";
import { Menu, Phone, X, Facebook, Instagram } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Container } from "./Container";
import { emergencyContacts } from "@/data/hours";
import logoImg from "@assets/logo.png";

const navLinks = [
  { href: "/", label: "Domov" },
  { href: "/storitve", label: "Storitve" },
  { href: "/osebje", label: "Osebje" },
  { href: "/delovni-cas", label: "Delovni čas" },
  { href: "/novice", label: "Novice" },
  { href: "/kontakt", label: "Kontakt" },
];

export function Header() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="bg-primary py-2 text-xs font-medium text-white sm:text-sm">
        <Container>
          <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
            <div className="flex items-center gap-3">
              <span>PON-PET: 7-19 SOB: 8-12</span>
              <div className="hidden h-4 w-[1px] bg-white/30 sm:block" />
              <div className="flex items-center gap-2">
                <a
                  href="https://www.facebook.com/profile.php?id=100049634306931&locale=sl_SI"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white/20 p-1 transition-colors hover:bg-white/40"
                  aria-label="Facebook"
                >
                  <Facebook className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://www.instagram.com/veterinatrebnje/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white/20 p-1 transition-colors hover:bg-white/40"
                  aria-label="Instagram"
                >
                  <Instagram className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <a
                href="tel:+38673482122"
                className="hover:underline"
                data-testid="link-header-phone"
              >
                07 348 21 22
              </a>
            </div>
          </div>
        </Container>
      </div>

      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" data-testid="link-logo">
            <img
              src={logoImg}
              alt="Veterinarska Postaja Trebnje"
              className="h-10 w-auto brightness-0 dark:invert"
            />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" data-testid="nav-desktop">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <Button
                  variant={location === link.href ? "secondary" : "ghost"}
                  size="sm"
                  data-testid={`link-nav-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                >
                  {link.label}
                </Button>
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a href={`tel:${emergencyContacts.mainPhone.replace(/\s/g, "")}`}>
              <Button variant="outline" size="sm" data-testid="button-call-main">
                <Phone className="mr-2 h-4 w-4" />
                {emergencyContacts.mainPhone}
              </Button>
            </a>
          </div>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" data-testid="button-mobile-menu">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Odpri meni</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <div className="flex flex-col gap-4 pt-8">
                <nav className="flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <Link key={link.href} href={link.href}>
                      <Button
                        variant={location === link.href ? "secondary" : "ghost"}
                        className="w-full justify-start"
                        onClick={() => setIsOpen(false)}
                        data-testid={`link-mobile-nav-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                      >
                        {link.label}
                      </Button>
                    </Link>
                  ))}
                </nav>

                <div className="mt-4 border-t pt-4">
                  <a href={`tel:${emergencyContacts.mainPhone.replace(/\s/g, "")}`}>
                    <Button className="w-full" data-testid="button-mobile-call">
                      <Phone className="mr-2 h-4 w-4" />
                      {emergencyContacts.mainPhone}
                    </Button>
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </header>
  );
}
