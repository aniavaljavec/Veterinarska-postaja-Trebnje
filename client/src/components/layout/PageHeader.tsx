import { Container } from "./Container";
import headerBg from "@/assets/header-bg.jpg";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <div className="relative overflow-hidden bg-slate-900 py-16 sm:py-24 lg:py-32">
      {/* Background Image with wash */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{ backgroundImage: `url(${headerBg})` }}
      />
      
      {/* Dark wash gradient to ensure readability */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-slate-900/60 via-slate-900/40 to-slate-900/60" />

      <Container className="relative z-20">
        <h1
          className="font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          data-testid="text-page-title"
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className="mt-6 max-w-2xl text-xl text-slate-200"
            data-testid="text-page-subtitle"
          >
            {subtitle}
          </p>
        )}
      </Container>
    </div>
  );
}
