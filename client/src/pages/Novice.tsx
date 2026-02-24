import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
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
  const {
    data: articles,
    isLoading,
    isError,
    refetch,
  } = useQuery<NewsArticle[]>({
    queryKey: ["/api/news"],
  });

  return (
    <>
      <PageHeader title="Novice in obvestila" />
      <section className="py-16">
        <Container>
          {isLoading ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex flex-col space-y-4">
                  <Skeleton className="aspect-video w-full rounded-2xl" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-20 w-full" />
                </div>
              ))}
            </div>
          ) : isError ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
                <AlertCircle className="h-8 w-8 text-destructive" />
              </div>
              <h3 className="mt-4 font-serif text-lg font-semibold">Napaka pri nalaganju novic</h3>
              <p className="mt-2 max-w-md text-muted-foreground">Prišlo je do napake pri nalaganju novic. Poskusite znova.</p>
              <Button variant="outline" className="mt-4" onClick={() => refetch()}>Poskusi znova</Button>
            </div>
          ) : articles && articles.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <Link key={article.id} href={`/novice/${article.id}`}>
                  <article className="group cursor-pointer flex flex-col h-full bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all overflow-hidden">
                    {article.imageUrl && (
                      <div className="aspect-video overflow-hidden">
                        <img
                          src={article.imageUrl}
                          alt={article.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    )}
                    <div className="p-6 flex flex-col flex-1">
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#4b90a4]">
                        {formatDate(article.publishedAt)}
                      </p>
                      <h2 className="mb-3 font-serif text-xl font-bold leading-tight text-slate-900 group-hover:text-[#4b90a4] transition-colors">
                        {article.title}
                      </h2>
                      <p className="text-slate-600 line-clamp-3 mb-6 flex-1">
                        {article.excerpt}
                      </p>
                      <div className="flex items-center text-sm font-semibold text-[#4b90a4]">
                        Preberi več <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                <Newspaper className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="mt-4 font-serif text-lg font-semibold">Trenutno ni novih obvestil</h3>
              <p className="mt-2 max-w-md text-muted-foreground">Tukaj bodo objavljene novice in obvestila.</p>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
