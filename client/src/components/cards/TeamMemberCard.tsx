import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Phone, X } from "lucide-react";
import type { TeamMember } from "@/data/team";

interface TeamMemberCardProps {
  member: TeamMember;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function getSpecialtyLabel(specialty: TeamMember["specialty"]): string {
  switch (specialty) {
    case "terenski":
      return "Teren";
    case "mešana praksa":
      return "Mešana praksa";
    case "mala praksa":
      return "Mala praksa";
    case "tehnik":
      return "Tehnik";
    case "študentka":
      return "Študentka";
    default:
      return specialty;
  }
}

export function TeamMemberCard({ member }: TeamMemberCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Card
        className="group h-full overflow-hidden transition-shadow hover:shadow-md"
        data-testid={`card-team-${member.id}`}
      >
        <CardContent className="flex flex-col items-center p-6 text-center">
          {member.imageUrl ? (
            <button
              onClick={() => setIsOpen(true)}
              className="relative w-full overflow-hidden rounded-lg mb-4 cursor-pointer group/image"
              data-testid={`button-image-enlarge-${member.id}`}
            >
              <img
                src={member.imageUrl}
                alt={member.name}
                className="w-full aspect-[3/4] object-cover transition-transform group-hover/image:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover/image:bg-black/20 transition-colors" />
            </button>
          ) : (
            <Avatar className="h-40 w-32 ring-4 ring-muted transition-all group-hover:ring-primary/20 mb-4">
              <AvatarFallback className="bg-primary/10 text-lg font-semibold text-primary">
                {getInitials(member.name)}
              </AvatarFallback>
            </Avatar>
          )}

          <div className="flex flex-wrap items-center justify-center gap-2">
            <h3 className="font-serif text-lg font-semibold" data-testid="text-member-name">
              {member.name}
            </h3>
            {member.isDirector && (
              <Badge variant="secondary" className="text-xs">
                Direktor
              </Badge>
            )}
          </div>

          <p
            className="mt-1 text-sm text-muted-foreground"
            data-testid="text-member-title"
          >
            {member.title}
          </p>

          {member.phone && (
            <a
              href={`tel:${member.phone.replace(/\s/g, "")}`}
              className="mt-3 flex items-center gap-2 text-sm font-medium text-primary hover:underline"
              data-testid={`link-member-phone-${member.id}`}
            >
              <Phone className="h-4 w-4" />
              {member.phone}
            </a>
          )}

          <Badge variant="outline" className="mt-3">
            {getSpecialtyLabel(member.specialty)}
          </Badge>
        </CardContent>
      </Card>

      {member.imageUrl && (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogContent className="max-w-2xl w-full border-0 bg-transparent shadow-none">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute right-4 top-4 z-50 rounded-full bg-black/50 p-2 hover:bg-black/70 transition-colors"
              data-testid={`button-close-image-${member.id}`}
            >
              <X className="h-6 w-6 text-white" />
            </button>
            <img
              src={member.imageUrl}
              alt={member.name}
              className="w-full rounded-lg"
            />
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
