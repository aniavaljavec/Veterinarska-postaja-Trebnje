import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { emergencyContacts, clinicAddress } from "@/data/hours";

import contactBg from "@/assets/contact-bg.jpg";

export default function Kontakt() {
  return (
    <>
      <PageHeader
        title="Kontaktirajte nas"
        subtitle="Pokličite nas, pošljite e-pošto ali nas obiščite v ambulanti."
        backgroundImage={contactBg}
      />

      <section className="py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-serif">
                    <Phone className="h-5 w-5 text-primary" />
                    Telefon
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Glavna številka
                    </p>
                    <a
                      href={`tel:${emergencyContacts.mainPhone.replace(/\s/g, "")}`}
                      className="text-xl font-semibold text-primary hover:underline"
                      data-testid="link-contact-main-phone"
                    >
                      {emergencyContacts.mainPhone}
                    </a>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Dežurni veterinar (nujna pomoč)
                    </p>
                    <a
                      href={`tel:${emergencyContacts.emergencyPhone.replace(/\s/g, "")}`}
                      className="text-xl font-semibold text-primary hover:underline"
                      data-testid="link-contact-emergency-phone"
                    >
                      {emergencyContacts.emergencyPhone}
                    </a>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-serif">
                    <Mail className="h-5 w-5 text-primary" />
                    E-pošta
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <a
                    href={`mailto:${emergencyContacts.email}`}
                    className="text-lg font-medium text-primary hover:underline"
                    data-testid="link-contact-email"
                  >
                    {emergencyContacts.email}
                  </a>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Odgovorili vam bomo v najkrajšem možnem času.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-serif">
                    <MapPin className="h-5 w-5 text-primary" />
                    Naslov
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <address className="not-italic">
                    <p className="font-medium">{clinicAddress.name}</p>
                    <p className="text-muted-foreground">{clinicAddress.street}</p>
                    <p className="text-muted-foreground">{clinicAddress.city}</p>
                    <p className="text-muted-foreground">{clinicAddress.country}</p>
                  </address>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      `${clinicAddress.street}, ${clinicAddress.city}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      variant="outline"
                      className="mt-4"
                      data-testid="button-open-maps"
                    >
                      <MapPin className="mr-2 h-4 w-4" />
                      Odpri v Google Maps
                    </Button>
                  </a>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-serif">
                    <Clock className="h-5 w-5 text-primary" />
                    Delovni čas
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Ponedeljek - Petek
                      </span>
                      <span className="font-medium">7:00 - 19:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Sobota</span>
                      <span className="font-medium">8:00 - 12:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Nedelja</span>
                      <span className="font-medium">Zaprto</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:sticky lg:top-32 lg:h-fit">
              <Card className="overflow-hidden">
                <div className="aspect-[4/3] w-full bg-muted">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2777.923861234567!2d15.0123456!3d45.9123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4765309e8aaaaaaa%3A0x0!2sPekel%208%2C%208210%20Trebnje!5e0!3m2!1ssl!2ssi!4v1700000000000!5m2!1ssl!2ssi"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Lokacija Veterinarske postaje Trebnje"
                    data-testid="map-embed"
                  />
                </div>
                <CardContent className="p-4">
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={`tel:${emergencyContacts.mainPhone.replace(/\s/g, "")}`}
                      className="flex-1"
                    >
                      <Button className="w-full" data-testid="button-contact-call">
                        <Phone className="mr-2 h-4 w-4" />
                        Pokličite nas
                      </Button>
                    </a>
                    <a
                      href={`mailto:${emergencyContacts.email}`}
                      className="flex-1"
                    >
                      <Button
                        variant="outline"
                        className="w-full"
                        data-testid="button-contact-email"
                      >
                        <Mail className="mr-2 h-4 w-4" />
                        Pošljite e-pošto
                      </Button>
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
