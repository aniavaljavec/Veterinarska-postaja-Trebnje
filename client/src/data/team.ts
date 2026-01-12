import dionizijImg from "@assets/dionizij_valjavec.jpg";
import damjanImg from "@assets/damjan_mismas.jpg";
import tinaImg from "@assets/tina_kovac.jpg";
import maruskaImg from "@assets/maruska_ratkai.jpg";

export interface TeamMember {
  id: string;
  name: string;
  title: string;
  specialty: "terenski" | "mešana praksa" | "mala praksa" | "tehnik";
  imageUrl?: string;
  isDirector?: boolean;
}

export const teamMembers: TeamMember[] = [
  {
    id: "1",
    name: "Dionizij Valjavec",
    title: "dr. vet. med., terenski veterinar, direktor",
    specialty: "terenski",
    imageUrl: dionizijImg,
    isDirector: true,
  },
  {
    id: "2",
    name: "Damjan Mišmaš",
    title: "dr. vet. med., terenski veterinar",
    specialty: "terenski",
    imageUrl: damjanImg,
  },
  {
    id: "3",
    name: "Tina Kovač",
    title: "dr. vet. med., mešana praksa",
    specialty: "mešana praksa",
    imageUrl: tinaImg,
  },
  {
    id: "4",
    name: "Mihaela Štokovnik",
    title: "dr. vet. med., mešana praksa",
    specialty: "mešana praksa",
  },
  {
    id: "5",
    name: "Tomaž Lončar",
    title: "dr. vet. med., mala praksa",
    specialty: "mala praksa",
  },
  {
    id: "6",
    name: "Lara Zavrnik",
    title: "dr. vet. med., mala praksa",
    specialty: "mala praksa",
  },
  {
    id: "7",
    name: "Maruška Ratkai",
    title: "dr. vet. med., mala praksa",
    specialty: "mala praksa",
    imageUrl: maruskaImg,
  },
  {
    id: "8",
    name: "Vesna",
    title: "vet. tehnik",
    specialty: "tehnik",
  },
];

export const getDirector = () => teamMembers.find((m) => m.isDirector);
