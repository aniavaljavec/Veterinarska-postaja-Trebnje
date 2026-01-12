import { Link } from "wouter";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center py-16">
      <Container>
        <div className="text-center">
          <div className="mb-4 font-serif text-8xl font-bold text-primary">
            404
          </div>
          <h1
            className="mb-4 font-serif text-3xl font-bold"
            data-testid="text-404-title"
          >
            Stran ni bila najdena
          </h1>
          <p className="mb-8 text-muted-foreground">
            Stran, ki jo iščete, ne obstaja ali je bila premaknjena.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/">
              <Button data-testid="link-404-home">
                <Home className="mr-2 h-4 w-4" />
                Nazaj na domačo stran
              </Button>
            </Link>
            <Button
              variant="outline"
              onClick={() => window.history.back()}
              data-testid="button-404-back"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Pojdi nazaj
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
