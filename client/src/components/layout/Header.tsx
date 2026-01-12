import { Link, useLocation } from "wouter";
import { Menu, Phone, X } from "lucide-react";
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
      <div className="bg-primary">
        <Container>
          <div className="flex items-center justify-center gap-2 py-2 text-sm font-medium sm:justify-end text-[#2E3A3F]">
            <Phone className="h-4 w-4" />
            <span>Dežurni veterinar:</span>
            <a
              href={`tel:${emergencyContacts.emergencyPhone.replace(/\s/g, "")}`}
              className="underline-offset-2 hover:underline"
              data-testid="link-emergency-phone"
            >
              {emergencyContacts.emergencyPhone}
            </a>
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
