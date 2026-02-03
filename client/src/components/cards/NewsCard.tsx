import { Calendar, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  imageUrl?: string;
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
    <Link href={`/novice/${article.id}`}>
      <Card
        className="group h-full overflow-hidden border-none bg-transparent shadow-none transition-all cursor-pointer"
        data-testid={`card-news-${article.id}`}
      >
        <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-muted shadow-sm">
          {article.imageUrl ? (
            <img
              src={article.imageUrl}
              alt={article.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-primary/5 text-primary">
              <Calendar className="h-12 w-12 opacity-20" />
            </div>
          )}
        </div>
        
        <div className="mt-4 flex flex-col gap-2 rounded-2xl bg-[#F4F4F4] p-6 transition-colors group-hover:bg-[#EAEAEA]">
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
            <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          </div>
          
          <h3
            className="font-serif text-xl font-bold leading-tight text-slate-900 group-hover:text-primary transition-colors"
            data-testid="text-news-title"
          >
            {article.title}
          </h3>
          
          <p
            className="line-clamp-3 text-sm leading-relaxed text-slate-600"
            data-testid="text-news-excerpt"
          >
            {article.excerpt}
          </p>

          <div className="mt-2 flex items-center text-sm font-semibold text-primary">
            Preberi več
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </Card>
    </Link>
  );
}
