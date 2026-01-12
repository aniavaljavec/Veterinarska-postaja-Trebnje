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
    <footer className="border-t bg-[#1a1a1a] text-white">
      <Container>
        <div className="flex flex-col items-center justify-between gap-12 py-16 lg:flex-row">
          {/* Left Side: Contact Info */}
          <div className="flex flex-col gap-4 text-center lg:text-left">
            <div className="space-y-1">
              <p className="text-sm opacity-80">{clinicAddress.street} - {clinicAddress.city}</p>
              <div className="flex items-center justify-center gap-4 text-sm font-medium lg:justify-start">
                <a href={`tel:${emergencyContacts.mainPhone.replace(/\s/g, "")}`} className="flex items-center gap-1 hover:text-primary transition-colors">
                  <Phone className="h-4 w-4" />
                  {emergencyContacts.mainPhone}
                </a>
                <span className="opacity-30">|</span>
                <a href={`mailto:${emergencyContacts.email}`} className="flex items-center gap-1 hover:text-primary transition-colors">
                  <Mail className="h-4 w-4" />
                  {emergencyContacts.email}
                </a>
              </div>
            </div>
          </div>

          {/* Middle: Logo */}
          <div className="order-first lg:order-none">
            <Link href="/" data-testid="link-footer-logo">
              <img
                src={logoImg}
                alt="Veterinarska Postaja Trebnje"
                className="h-24 w-auto brightness-0 invert"
              />
            </Link>
          </div>

          {/* Right Side: Hours & Emergency */}
          <div className="flex flex-col gap-2 text-center text-sm lg:text-right">
            <div className="space-y-1 opacity-80">
              <p>Ponedeljek-petek: 7:00-19:00</p>
              <p>Sobota: 8:00-12:00</p>
              <p>Nedelja: zaprto</p>
            </div>
            <div className="mt-2 font-medium">
              <p>Dežurni veterinar: <span className="text-primary">07 348 21 20</span></p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-6">
          <p className="text-center text-xs opacity-40">
            &copy; {currentYear} {clinicAddress.name}. Vse pravice pridržane.
          </p>
        </div>
      </Container>
    </footer>
  );
}
