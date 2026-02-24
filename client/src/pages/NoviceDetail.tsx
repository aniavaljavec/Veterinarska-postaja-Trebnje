import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import type { NewsArticle } from "@shared/schema";
import ReactMarkdown from "react-markdown";

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("sl-SI", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function NoviceDetail() {
  const [, params] = useRoute("/novice/:id");
  const id = params?.id;

  const {
    data: article,
    isLoading,
    isError,
  } = useQuery<NewsArticle>({
    queryKey: [`/api/news/${id}`],
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <>
        <PageHeader title="Nalaganje..." />
        <section className="py-16">
          <Container>
            <div className="max-w-3xl mx-auto space-y-8">
              <Skeleton className="h-12 w-3/4" />
              <Skeleton className="h-4 w-32" />
              <Skeleton className="aspect-video w-full rounded-2xl" />
              <div className="space-y-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            </div>
          </Container>
        </section>
      </>
    );
  }

  if (isError || !article) {
    return (
      <>
        <PageHeader title="Novica ni bila najdena" />
        <section className="py-16">
          <Container>
            <div className="flex flex-col items-center justify-center text-center">
              <AlertCircle className="h-12 w-12 text-destructive mb-4" />
              <h2 className="text-2xl font-serif font-bold mb-4">Ups! Novice nismo našli.</h2>
              <Button asChild variant="outline">
                <a href="/novice">Nazaj na vse novice</a>
              </Button>
            </div>
          </Container>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHeader title={article.title} />
      <section className="py-16">
        <Container>
          <div className="max-w-3xl mx-auto">
            <Button asChild variant="ghost" className="mb-8 -ml-4 text-muted-foreground hover:text-[#4b90a4]">
              <a href="/novice" className="flex items-center">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Nazaj na vse novice
              </a>
            </Button>

            <article>
              <header className="mb-8">
                <p className="text-sm font-semibold uppercase tracking-wider text-[#4b90a4] mb-2">
                  {formatDate(article.publishedAt)}
                </p>
                <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight text-slate-900">
                  {article.title}
                </h1>
              </header>

              {article.imageUrl && (
                <div className="mb-10 overflow-hidden rounded-2xl shadow-sm">
                  <img
                    src={article.imageUrl}
                    alt={article.title}
                    className="w-full h-auto object-cover"
                  />
                </div>
              )}

              <div className="prose prose-slate lg:prose-lg max-w-none prose-headings:font-serif prose-headings:text-slate-900 prose-a:text-[#4b90a4] hover:prose-a:underline">
                <ReactMarkdown>{article.content}</ReactMarkdown>
              </div>
            </article>
          </div>
        </Container>
      </section>
    </>
  );
}
