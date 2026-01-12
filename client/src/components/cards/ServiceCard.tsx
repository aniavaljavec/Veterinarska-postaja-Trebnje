import {
  PawPrint,
  Truck,
  Scissors,
  Shield,
  Microscope,
  Pill,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { Service } from "@/data/services";

const iconMap: Record<string, LucideIcon> = {
  PawPrint,
  Truck,
  Scissors,
  Shield,
  Microscope,
  Pill,
};

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const IconComponent = iconMap[service.icon] || PawPrint;

  return (
    <Card
      className="group h-full transition-shadow hover:shadow-md"
      data-testid={`card-service-${service.id}`}
    >
      <CardContent className="flex h-full flex-col p-6">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
          <IconComponent className="h-6 w-6" />
        </div>
        <h3 className="mb-2 font-serif text-lg font-semibold" data-testid="text-service-title">
          {service.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground" data-testid="text-service-description">
          {service.description}
        </p>
      </CardContent>
    </Card>
  );
}
