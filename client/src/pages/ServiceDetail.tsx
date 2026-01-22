import { useRoute } from "wouter";
import { services } from "@/data/services";
import { emergencyContacts } from "@/data/hours";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Phone, CheckCircle2, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function ServiceDetail() {
  const [, params] = useRoute("/storitve/:id");
  const service = services.find((s) => s.id === params?.id);

  if (!service) {
    return (
      <Container className="py-20 text-center">
        <h1 className="text-2xl font-bold">Storitev ni bila najdena</h1>
        <Link href="/storitve">
          <Button variant="ghost" className="mt-4">Nazaj na storitve</Button>
        </Link>
      </Container>
    );
  }

  return (
    <>
      <PageHeader
        title={service.title}
        description={service.description}
      />

      <section className="py-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-12">
              <div>
                <Link href="/storitve">
                  <Button variant="ghost" className="mb-6 pl-0 hover:bg-transparent">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Nazaj na vse storitve
                  </Button>
                </Link>
                <h2 className="mb-6 text-3xl font-serif font-bold text-primary">O storitvi</h2>
                <div className="text-lg leading-relaxed text-muted-foreground whitespace-pre-line">
                  {service.fullDescription}
                </div>
              </div>

              <div>
                <h3 className="mb-6 text-2xl font-serif font-bold text-primary">Pogosti razlogi za obisk</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  {service.reasons.map((reason, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" />
                      <span>{reason}</span>
                    </div>
                  ))}
                </div>
              </div>

              {service.faqs.length > 0 && (
                <div>
                  <h3 className="mb-6 text-2xl font-serif font-bold text-primary">Pogosta vprašanja</h3>
                  <Accordion type="single" collapsible className="w-full">
                    {service.faqs.map((faq, idx) => (
                      <AccordionItem key={idx} value={`faq-${idx}`}>
                        <AccordionTrigger className="text-left font-semibold">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground leading-relaxed">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <Card className="border-primary/20 bg-primary/5 sticky top-24">
                <CardHeader>
                  <CardTitle className="font-serif">Potrebujete pomoč?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Za naročanje ali dodatna vprašanja nas pokličite na našo glavno številko.
                  </p>
                  <a href={`tel:${emergencyContacts.mainPhone.replace(/\s/g, "")}`} className="block">
                    <Button className="w-full" size="lg">
                      <Phone className="mr-2 h-5 w-5" />
                      {emergencyContacts.mainPhone}
                    </Button>
                  </a>
                  <p className="text-xs text-center text-muted-foreground">
                    V nujnih primerih izven delovnega časa: {emergencyContacts.emergencyPhone}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
