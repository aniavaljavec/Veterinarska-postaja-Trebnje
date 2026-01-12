import { Container } from "./Container";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <div className="bg-muted/50 py-12 sm:py-16">
      <Container>
        <h1
          className="font-serif text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
          data-testid="text-page-title"
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className="mt-4 max-w-2xl text-lg text-muted-foreground"
            data-testid="text-page-subtitle"
          >
            {subtitle}
          </p>
        )}
      </Container>
    </div>
  );
}
