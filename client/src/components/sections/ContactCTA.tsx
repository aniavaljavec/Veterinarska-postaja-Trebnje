import { Link } from "wouter";
import { Phone, Clock, MapPin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import { emergencyContacts, clinicAddress } from "@/data/hours";

export function ContactCTA() {
  return (
    <section className="bg-primary py-16 text-primary-foreground" data-testid="section-contact-cta">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2
              className="font-serif text-3xl font-bold tracking-tight sm:text-4xl"
              data-testid="text-cta-title"
            >
              Potrebujete veterinarja?
            </h2>
            <p className="mt-4 text-lg opacity-90">
              Kontaktirajte nas po telefonu ali e-pošti. 
              V nujnih primerih smo na voljo tudi izven delovnega časa.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a href={`tel:${emergencyContacts.mainPhone.replace(/\s/g, "")}`}>
                <Button
                  size="lg"
                  variant="secondary"
                  className="w-full sm:w-auto"
                  data-testid="button-cta-call"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  {emergencyContacts.mainPhone}
                </Button>
              </a>
              <a href={`mailto:${emergencyContacts.email}`}>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 sm:w-auto"
                  data-testid="button-cta-email"
                >
                  <Mail className="mr-2 h-5 w-5" />
                  Pošlji e-pošto
                </Button>
              </a>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-foreground/10">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">Naslov</h3>
                <p className="mt-1 text-sm opacity-90">
                  {clinicAddress.street}
                  <br />
                  {clinicAddress.city}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-foreground/10">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">Delovni čas</h3>
                <p className="mt-1 text-sm opacity-90">
                  Pon - Pet: 7:00 - 19:00
                  <br />
                  Sob: 8:00 - 12:00
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 sm:col-span-2">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-foreground/10">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">Dežurni veterinar</h3>
                <p className="mt-1 text-sm opacity-90">
                  Za nujne primere izven delovnega časa:
                </p>
                <a
                  href={`tel:${emergencyContacts.emergencyPhone.replace(/\s/g, "")}`}
                  className="mt-1 inline-block text-lg font-bold underline-offset-2 hover:underline"
                  data-testid="link-cta-emergency"
                >
                  {emergencyContacts.emergencyPhone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
