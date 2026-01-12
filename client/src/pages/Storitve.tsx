import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { services } from "@/data/services";

export default function Storitve() {
  return (
    <>
      <PageHeader
        title="Naše storitve"
        subtitle="Nudimo širok spekter veterinarskih storitev za male živali, govedo, konje in druge rejne živali."
      />

      <section className="py-16">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
