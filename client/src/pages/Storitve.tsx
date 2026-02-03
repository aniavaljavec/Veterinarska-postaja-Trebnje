import { services } from "@/data/services";
import { emergencyContacts } from "@/data/hours";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  HeartPulse, 
  Scissors, 
  Microscope, 
  Camera, 
  Bed, 
  AlertCircle,
  Phone,
  ArrowRight
} from "lucide-react";
import { Link } from "wouter";

const iconMap: Record<string, any> = {
  HeartPulse,
  Scissors,
  Microscope,
  Camera,
  Bed,
  AlertCircle,
};

import servicesBg from "@/assets/services-bg.jpg";

export default function Storitve() {
  return (
    <>
      <PageHeader
        title="Naše storitve"
        subtitle="Zagotavljamo celovito in strokovno veterinarsko oskrbo za vaše ljubljenčke z najsodobnejšo opremo."
        backgroundImage={servicesBg}
      />

      <section className="py-20">
        <Container>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = iconMap[service.icon];
              return (
                <Card key={service.id} className="flex flex-col border-none shadow-md hover:shadow-lg transition-shadow">
                  <CardHeader className="flex-1">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      {Icon && <Icon className="h-6 w-6" />}
                    </div>
                    <CardTitle className="text-xl font-serif text-primary leading-tight">
                      {service.title}
                    </CardTitle>
                    <p className="mt-4 text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </CardHeader>
                  <CardContent className="pt-0 space-y-3">
                    <Link href={`/storitve/${service.id}`}>
                      <Button variant="outline" className="w-full justify-between group">
                        Več o tem
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </Link>
                    <a href={`tel:${emergencyContacts.mainPhone.replace(/\s/g, "")}`} className="block">
                      <Button className="w-full">
                        <Phone className="mr-2 h-4 w-4" />
                        Pokliči {emergencyContacts.mainPhone}
                      </Button>
                    </a>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
