import { useQuery } from "@tanstack/react-query";
import { Newspaper, AlertCircle, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import type { NewsArticle } from "@shared/schema";

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("sl-SI", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function Novice() {
  const { data: articles, isLoading, isError, refetch } = useQuery<NewsArticle[]>({
    queryKey: ["/api/news"],
  });

  return (
    <>
      <PageHeader
        title="Novice in obvestila"
        subtitle="Spremljajte najnovejše novice, obvestila in informacije o naših storitvah."
      />

      <section className="py-16">
        <Container>
          {isLoading ? (
            <div className="space-y-12">
              {[1, 2].map((i) => (
                <div key={i} className="flex flex-col gap-8 md:flex-row">
                  <Skeleton className="aspect-video w-full rounded-2xl md:w-1/3" />
                  <div className="flex-1 space-y-4">
                    <Skeleton className="h-8 w-3/4" />
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-32 w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : isError ? (
            <div
              className="flex flex-col items-center justify-center py-16 text-center"
              data-testid="error-state-news"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
                <AlertCircle className="h-8 w-8 text-destructive" />
              </div>
              <h3 className="mt-4 font-serif text-lg font-semibold">
                Napaka pri nalaganju novic
              </h3>
              <p className="mt-2 max-w-md text-muted-foreground">
                Prišlo je do napake pri nalaganju novic. Poskusite znova.
              </p>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => refetch()}
                data-testid="button-retry-news"
              >
                Poskusi znova
              </Button>
            </div>
          ) : articles && articles.length > 0 ? (
            <div className="space-y-16">
              {articles.map((article) => (
                <div key={article.id} className="block overflow-hidden">
                  <h2 className="mb-4 font-serif text-3xl font-bold leading-tight text-slate-900">
                    {article.title}
                  </h2>
                  <p className="mb-6 text-sm font-medium text-muted-foreground uppercase tracking-wider">
                    {formatDate(article.publishedAt)}
                  </p>
                  
                  <div className="flex flex-col gap-8">
                    {article.imageUrl && (
                      <div className="w-full md:float-left md:mr-8 md:mb-4 md:w-1/2 lg:w-2/5">
                        <img
                          src={article.imageUrl}
                          alt={article.title}
                          className="w-full rounded-2xl object-cover shadow-sm"
                        />
                      </div>
                    )}
                    <div className="mt-6 prose prose-slate max-w-none text-slate-700 leading-relaxed whitespace-pre-wrap font-sans text-lg prose-h3:text-black prose-h3:font-bold prose-h3:text-xl">
                      {article.content.split('\n').map((line, i) => {
                        const subtitles = [
                          "Rok in prijava na cepljenje",
                          "Kaj je bolezen modrikastega jezika?",
                          "Dovzetne živali",
                          "Klinični znaki bolezni",
                          "Zdravljenje in ukrepi",
                          "O cepljenju",
                          "Kaj lahko storite?"
                        ];
                        if (subtitles.includes(line.trim())) {
                          return <h3 key={i} className="mt-8 mb-4 text-black font-bold text-xl">{line}</h3>;
                        }
                        return line;
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div
              className="flex flex-col items-center justify-center py-16 text-center"
              data-testid="empty-state-news"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                <Newspaper className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="mt-4 font-serif text-lg font-semibold">
                Trenutno ni novih obvestil
              </h3>
              <p className="mt-2 max-w-md text-muted-foreground">
                Tukaj bodo objavljene novice in obvestila o naših storitvah,
                delovnem času in drugih pomembnih informacijah.
              </p>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
