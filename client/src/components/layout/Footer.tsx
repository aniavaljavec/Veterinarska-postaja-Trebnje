import { Link } from "wouter";
import { Phone, Mail, MapPin } from "lucide-react";
import { Container } from "./Container";
import { emergencyContacts, clinicAddress } from "@/data/hours";
import logoImg from "@assets/logo.png";

const navLinks = [
  { href: "/", label: "Domov" },
  { href: "/storitve", label: "Storitve" },
  { href: "/osebje", label: "Osebje" },
  { href: "/delovni-cas", label: "Delovni čas" },
  { href: "/novice", label: "Novice" },
  { href: "/kontakt", label: "Kontakt" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-muted/30">
      <Container>
        <div className="grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" data-testid="link-footer-logo">
              <img
                src={logoImg}
                alt="Veterinarska Postaja Trebnje"
                className="h-10 w-auto brightness-0 dark:brightness-100"
              />
            </Link>
            <p className="text-sm text-muted-foreground">
              Strokovna veterinarska oskrba za vaše ljubljenčke in živino.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-serif font-semibold">Navigacija</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-serif font-semibold">Kontakt</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>
                  {clinicAddress.street}
                  <br />
                  {clinicAddress.city}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${emergencyContacts.mainPhone.replace(/\s/g, "")}`}
                  className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  data-testid="link-footer-phone"
                >
                  <Phone className="h-4 w-4 shrink-0 text-primary" />
                  {emergencyContacts.mainPhone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${emergencyContacts.email}`}
                  className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  data-testid="link-footer-email"
                >
                  <Mail className="h-4 w-4 shrink-0 text-primary" />
                  {emergencyContacts.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-serif font-semibold">Dežurni veterinar</h3>
            <p className="text-sm text-muted-foreground">
              V nujnih primerih nas lahko pokličete tudi izven delovnega časa.
            </p>
            <a
              href={`tel:${emergencyContacts.emergencyPhone.replace(/\s/g, "")}`}
              className="mt-2 inline-flex items-center gap-2 text-lg font-semibold text-primary"
              data-testid="link-footer-emergency"
            >
              <Phone className="h-5 w-5" />
              {emergencyContacts.emergencyPhone}
            </a>
          </div>
        </div>

        <div className="border-t py-6">
          <p className="text-center text-sm text-muted-foreground">
            &copy; {currentYear} {clinicAddress.name}. Vse pravice pridržane.
          </p>
        </div>
      </Container>
    </footer>
  );
}
