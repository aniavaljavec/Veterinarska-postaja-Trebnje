import { Link } from "wouter";
import { Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import { emergencyContacts } from "@/data/hours";
import heroImg from "@assets/veterinarska_postaja.jpg";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden" data-testid="section-hero">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Veterinarska postaja Trebnje"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/60 to-background/20 dark:from-background/90 dark:via-background/75 dark:to-background/40" />
      </div>

      <Container className="relative">
        <div className="flex min-h-[70vh] flex-col justify-center py-16 lg:max-w-2xl lg:py-24">
          <h1
            className="font-serif text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
            data-testid="text-hero-title"
          >
            Veterinarska Postaja{" "}
            <span className="text-primary">Trebnje</span>
          </h1>

          <p
            className="mt-6 text-lg leading-relaxed text-muted-foreground sm:text-xl"
            data-testid="text-hero-subtitle"
          >
            Strokovna veterinarska oskrba za vaše ljubljenčke in živino. 
            Z vami skrbimo za zdravje vaših živali že od leta 1960.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href={`tel:${emergencyContacts.mainPhone.replace(/\s/g, "")}`}>
              <Button size="lg" className="w-full sm:w-auto" data-testid="button-hero-call">
                <Phone className="mr-2 h-5 w-5" />
                Pokličite nas
              </Button>
            </a>
            <a href={`mailto:${emergencyContacts.email}`}>
              <Button
                variant="outline"
                size="lg"
                className="w-full bg-background/80 backdrop-blur sm:w-auto"
                data-testid="button-hero-email"
              >
                <Mail className="mr-2 h-5 w-5" />
                Pošljite e-pošto
              </Button>
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-serif text-lg font-bold text-primary">
                60+
              </div>
              <span>let izkušenj</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/30 font-serif text-lg font-bold text-secondary-foreground">
                8
              </div>
              <span>strokovnjakov</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
