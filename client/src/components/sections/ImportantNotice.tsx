import { AlertTriangle, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";

export function ImportantNotice() {
  return (
    <section className="bg-destructive/5 py-12 border-y border-destructive/10" data-testid="section-important-notice">
      <Container>
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left md:justify-between">
          <div className="flex flex-col items-center gap-4 md:flex-row">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10 text-destructive animate-pulse">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-destructive">
                Pomembna obvestila
              </h2>
              <p className="mt-1 text-lg font-medium text-slate-900">
                Obvezno cepljenje goveda in drobnice proti modrikastemu jeziku 2026
              </p>
            </div>
          </div>
          <Link href="/novice/1">
            <Button variant="destructive" size="lg" className="group" data-testid="button-notice-link">
              Preberite več
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}
