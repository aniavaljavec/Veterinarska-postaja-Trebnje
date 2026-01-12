import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/layout/Container";
import { getDirector, teamMembers } from "@/data/team";

export function TeamPreview() {
  const director = getDirector();

  if (!director) return null;

  return (
    <section className="bg-muted/30 py-16 lg:py-24" data-testid="section-team-preview">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2
              className="font-serif text-3xl font-bold tracking-tight sm:text-4xl"
              data-testid="text-team-title"
            >
              Naša ekipa
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Za vas skrbi ekipa izkušenih veterinarjev in strokovnjakov. 
              Naše poslanstvo je zagotoviti najboljšo možno oskrbo za vaše živali.
            </p>

            <div className="mt-8">
              <Card className="border-none bg-background shadow-md">
                <CardContent className="flex items-center gap-4 p-4">
                  <Avatar className="h-16 w-16 ring-2 ring-primary/20">
                    {director.imageUrl ? (
                      <AvatarImage
                        src={director.imageUrl}
                        alt={director.name}
                        className="object-cover"
                      />
                    ) : null}
                    <AvatarFallback className="bg-primary/10 text-lg font-semibold text-primary">
                      {director.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold">{director.name}</h3>
                      <Badge variant="secondary" className="text-xs">
                        Direktor
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {director.title}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="mt-6 flex items-center gap-4">
              <div className="text-center">
                <div className="font-serif text-3xl font-bold text-primary">
                  {teamMembers.length}
                </div>
                <div className="text-sm text-muted-foreground">članov ekipe</div>
              </div>
              <div className="h-12 w-px bg-border" />
              <Link href="/osebje">
                <Button data-testid="link-team-all">
                  Spoznajte ekipo
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="relative">
              <div className="grid grid-cols-3 gap-3">
                {teamMembers.slice(0, 6).map((member, index) => (
                  <div
                    key={member.id}
                    className={`aspect-square overflow-hidden rounded-lg ${
                      index === 0 ? "col-span-2 row-span-2" : ""
                    }`}
                  >
                    {member.imageUrl ? (
                      <img
                        src={member.imageUrl}
                        alt={member.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-muted">
                        <span className="font-serif text-2xl font-bold text-muted-foreground/50">
                          {member.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
