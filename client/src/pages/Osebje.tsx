import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { TeamMemberCard } from "@/components/cards/TeamMemberCard";
import { ImageGallery } from "@/components/shared/ImageGallery";
import { teamMembers, groupPhoto } from "@/data/team";
import operacijska1Img from "@/assets/operacijska_1.jpg";
import rentgenImg from "@/assets/rentgen.jpg";
import operacijska3Img from "@/assets/operacijska_3.jpg";

const clinicImages = [
  { src: operacijska1Img, alt: "Operacijska soba" },
  { src: rentgenImg, alt: "Rentgen" },
  { src: operacijska3Img, alt: "Operacijska soba" },
];

import teamBg from "@/assets/team-bg.jpg";

export default function Osebje() {
  return (
    <>
      <PageHeader
        title="Naša ekipa"
        subtitle="Spoznajte ekipo izkušenih veterinarjev, ki skrbijo za zdravje vaših živali."
        backgroundImage={teamBg}
      />

      <section className="py-16">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => (
              <TeamMemberCard key={member.id} member={member} />
            ))}
          </div>

          <div className="mt-16 overflow-hidden rounded-2xl shadow-lg">
            <img 
              src={groupPhoto.imageUrl} 
              alt={groupPhoto.caption}
              className="w-full object-cover"
            />
            <div className="bg-white p-6 text-center">
              <p className="font-serif text-xl font-semibold text-slate-900">{groupPhoto.caption}</p>
            </div>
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
