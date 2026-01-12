import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { TeamMemberCard } from "@/components/cards/TeamMemberCard";
import { ImageGallery } from "@/components/shared/ImageGallery";
import { teamMembers } from "@/data/team";
import waitingRoomImg from "@assets/cakalnica.jpg";
import operatingRoomImg from "@assets/operacijska_soba.jpg";

const clinicImages = [
  { src: waitingRoomImg, alt: "Čakalnica" },
  { src: operatingRoomImg, alt: "Operacijska soba" },
];

export default function Osebje() {
  return (
    <>
      <PageHeader
        title="Naša ekipa"
        subtitle="Spoznajte ekipo izkušenih veterinarjev in strokovnjakov, ki skrbijo za zdravje vaših živali."
      />

      <section className="py-16">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => (
              <TeamMemberCard key={member.id} member={member} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-muted/30 py-16">
        <Container>
          <h2
            className="mb-8 font-serif text-2xl font-bold sm:text-3xl"
            data-testid="text-gallery-title"
          >
            Naši prostori
          </h2>
          <ImageGallery images={clinicImages} />
        </Container>
      </section>
    </>
  );
}
