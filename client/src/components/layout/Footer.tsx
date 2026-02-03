import { Link, useLocation } from "wouter";
import { Phone, Mail, MapPin } from "lucide-react";
import { Container } from "./Container";
import { emergencyContacts, clinicAddress } from "@/data/hours";
import logoImg from "@/assets/nov_logo.png";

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
  const [location] = useLocation();
  const isHome = location === "/";

  return (
    <footer className="border-t bg-white text-slate-900">
      <Container>
        {!isHome && (
          <div className="flex flex-col items-start justify-between gap-12 py-16 lg:flex-row lg:items-start">
            {/* Left Side: Contact Info */}
            <div className="flex flex-col gap-6 text-left w-full lg:w-1/3">
              <h3 className="text-xl font-bold text-slate-900">Kontakt</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#4A90A4] shrink-0 mt-0.5" />
                  <div className="text-[14px] text-slate-600 leading-snug">
                    <p>{clinicAddress.street}</p>
                    <p>{clinicAddress.city}</p>
                  </div>
                </div>
                <a href={`tel:${emergencyContacts.mainPhone.replace(/\s/g, "")}`} className="flex items-center gap-3 hover:text-primary transition-colors text-slate-600 text-[14px]">
                  <Phone className="h-5 w-5 text-[#4A90A4]" />
                  {emergencyContacts.mainPhone}
                </a>
                <a href={`mailto:${emergencyContacts.email}`} className="flex items-center gap-3 hover:text-primary transition-colors text-slate-600 text-[14px]">
                  <Mail className="h-5 w-5 text-[#4A90A4]" />
                  {emergencyContacts.email}
                </a>
              </div>
            </div>

            {/* Middle: Logo */}
            <div className="flex justify-center w-full lg:w-1/3 order-first lg:order-none">
              <Link href="/" data-testid="link-footer-logo">
                <img
                  src={logoImg}
                  alt="Veterinarska Postaja Trebnje"
                  className="h-32 w-auto"
                />
              </Link>
            </div>

            {/* Right Side: Hours & Emergency */}
            <div className="flex flex-col gap-6 text-left w-full lg:w-1/3 lg:text-right">
              <h3 className="text-xl font-bold text-slate-900 lg:invisible lg:h-0">Delovni čas</h3>
              <div className="space-y-1 text-[14px] text-slate-600">
                <p>Ponedeljek-petek: 7:00-19:00</p>
                <p>Sobota: 8:00-12:00</p>
                <p>Nedelja: zaprto</p>
              </div>
              <div className="mt-2 text-[14px] font-medium text-slate-900">
                <p>Dežurni veterinar: <span className="text-primary font-bold">07 348 21 20</span></p>
              </div>
            </div>
          </div>
        )}

        <div className="border-t py-6">
          <p className="text-center text-xs text-muted-foreground">
            &copy; {currentYear} {clinicAddress.name}. Vse pravice pridržane.
          </p>
        </div>
      </Container>
    </footer>
  );
}
