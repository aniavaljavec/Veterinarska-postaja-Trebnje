import { Phone, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { HoursTable } from "@/components/shared/HoursTable";
import { emergencyContacts } from "@/data/hours";

import hoursBg from "@/assets/hours-bg.jpg";

export default function DelovniCas() {
  return (
    <>
      <PageHeader
        title="Delovni čas"
        subtitle="Preverite naš urnik in nas obiščite v delovnem času ali nas pokličite v nujnih primerih."
        backgroundImage={hoursBg}
      />

      <section className="py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <h2
                className="mb-6 font-serif text-2xl font-bold"
                data-testid="text-hours-title"
              >
                Delovni urnik
              </h2>
              <HoursTable />

              <div className="mt-6 flex items-center gap-3 text-sm text-muted-foreground">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <p>
                  V primeru državnih praznikov smo lahko zaprti. Za več
                  informacij nas pokličite.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="font-serif">Telefonska številka</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 text-muted-foreground">
                    Za naročanje in splošne informacije nas pokličite v
                    delovnem času.
                  </p>
                  <a href={`tel:${emergencyContacts.mainPhone.replace(/\s/g, "")}`}>
                    <Button
                      variant="outline"
                      size="lg"
                      className="w-full"
                      data-testid="button-main-call"
                    >
                      <Phone className="mr-2 h-5 w-5" />
                      {emergencyContacts.mainPhone}
                    </Button>
                  </a>
                </CardContent>
              </Card>

              <Card className="border-primary/20 bg-primary/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-serif">
                    <Phone className="h-5 w-5 text-primary" />
                    Dežurni veterinar
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 text-muted-foreground">
                    V nujnih primerih nas lahko pokličete tudi izven delovnega
                    časa. Na voljo smo 24 ur na dan, 7 dni v tednu.
                  </p>
                  <a
                    href={`tel:${emergencyContacts.emergencyPhone.replace(/\s/g, "")}`}
                  >
                    <Button size="lg" className="w-full" data-testid="button-emergency-call">
                      <Phone className="mr-2 h-5 w-5" />
                      {emergencyContacts.emergencyPhone}
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
