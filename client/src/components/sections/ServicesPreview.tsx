import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { services } from "@/data/services";

export function ServicesPreview() {
  const previewServices = services.slice(0, 4);

  return (
    <section className="py-16 lg:py-24" data-testid="section-services-preview">
      <Container>
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              className="font-serif text-3xl font-bold tracking-tight sm:text-4xl"
              data-testid="text-services-title"
            >
              Naše storitve
            </h2>
            <p className="mt-2 text-muted-foreground">
              Nudimo širok spekter veterinarskih storitev za vse vrste živali.
            </p>
          </div>
          <Link href="/storitve">
            <Button variant="outline" data-testid="link-services-all">
              Vse storitve
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {previewServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </Container>
    </section>
  );
}
