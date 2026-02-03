import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import vaccinationImg from "@/assets/vaccination-notice.png";

export function ImportantNotice() {
  return (
    <section className="bg-destructive/5 py-12 border-y border-destructive/10" data-testid="section-important-notice">
      <Container>
        <div className="flex flex-col items-center gap-8">
          <div className="w-full max-w-4xl overflow-hidden rounded-2xl shadow-lg border border-destructive/20">
            <img 
              src={vaccinationImg} 
              alt="Obvezno cepljenje goveda in drobnice v letu 2026 - Prijava na cepljenje za modrikasti jezik" 
              className="w-full h-auto"
            />
          </div>
          
          <Link href="/novice">
            <Button variant="destructive" size="lg" className="group h-12 px-8 text-lg" data-testid="button-notice-link">
              Preberite več
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}
