import { useQuery } from "@tanstack/react-query";
import { Newspaper, AlertCircle } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { NewsCard, type NewsArticle } from "@/components/cards/NewsCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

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
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="space-y-4" data-testid={`skeleton-news-${i}`}>
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-6 w-full" />
                  <Skeleton className="h-20 w-full" />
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
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <NewsCard key={article.id} article={article} />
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
