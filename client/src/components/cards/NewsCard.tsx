import { Calendar } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  publishedAt: string;
  isPublished: boolean;
}

interface NewsCardProps {
  article: NewsArticle;
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("sl-SI", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function NewsCard({ article }: NewsCardProps) {
  return (
    <Card
      className="h-full transition-shadow hover:shadow-md"
      data-testid={`card-news-${article.id}`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <h3
          className="mb-2 font-serif text-lg font-semibold leading-snug"
          data-testid="text-news-title"
        >
          {article.title}
        </h3>
        <p
          className="text-sm leading-relaxed text-muted-foreground"
          data-testid="text-news-excerpt"
        >
          {article.excerpt}
        </p>
      </CardContent>
    </Card>
  );
}
