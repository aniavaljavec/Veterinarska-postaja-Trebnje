import dionizijImg from "../assets/dionizij_new.jpg";
import damjanImg from "../assets/damjan_new.jpg";
import tinaImg from "../assets/tina_new.jpg";
import tomazImg from "../assets/tomaz_new.jpg";
import laraImg from "../assets/lara_new.jpg";
import maruskaImg from "../assets/maruska_new.jpg";
import mihaImg from "../assets/miha_new.jpg";
import vesnaImg from "../assets/vesna_new.jpg";
import anjaImg from "../assets/anja_new.jpg";
import groupImg from "../assets/group_new.jpg";

export interface TeamMember {
  id: string;
  name: string;
  title: string;
  specialty: "terenski" | "mešana praksa" | "mala praksa" | "tehnik" | "skupina" | "študentka";
  imageUrl?: string;
  phone?: string;
  isDirector?: boolean;
}

export const teamMembers: TeamMember[] = [
  {
    id: "1",
    name: "Dionizij Valjavec",
    title: "dr. vet. med., terenski veterinar, direktor",
    specialty: "terenski",
    imageUrl: dionizijImg,
    phone: "041 606 903",
    isDirector: true,
  },
  {
    id: "2",
    name: "Damjan Mišmaš",
    title: "dr. vet. med., terenski veterinar",
    specialty: "terenski",
    imageUrl: damjanImg,
    phone: "041 310 307",
  },
  {
    id: "3",
    name: "Tina Kovač",
    title: "dr. vet. med., mešana praksa",
    specialty: "mešana praksa",
    imageUrl: tinaImg,
    phone: "031 380 257",
  },
  {
    id: "4",
    name: "Mihaela Štokovnik",
    title: "dr. vet. med., mešana praksa",
    specialty: "mešana praksa",
    phone: "070 810 083",
  },
  {
    id: "5",
    name: "Tomaž Lončar",
    title: "dr. vet. med., mala praksa",
    specialty: "mala praksa",
    imageUrl: tomazImg,
    phone: "07 348 21 22",
  },
  {
    id: "6",
    name: "Lara Zavrnik",
    title: "dr. vet. med., mala praksa",
    specialty: "mala praksa",
    imageUrl: laraImg,
    phone: "07 348 21 22",
  },
  {
    id: "7",
    name: "Maruška Ratkai",
    title: "dr. vet. med., mala praksa",
    specialty: "mala praksa",
    imageUrl: maruskaImg,
    phone: "040 197 304",
  },
  {
    id: "8",
    name: "Mihael Kališek",
    title: "vet. tehnik",
    specialty: "tehnik",
    imageUrl: mihaImg,
    phone: "041 619 574",
  },
  {
    id: "9",
    name: "Vesna Mandelj",
    title: "vet. tehnik",
    specialty: "tehnik",
    imageUrl: vesnaImg,
    phone: "07 348 21 22",
  },
  {
    id: "10",
    name: "Anja Valjavec",
    title: "študentka veterinarske medicine",
    specialty: "študentka",
    imageUrl: anjaImg,
  },
];

export const groupPhoto = {
  imageUrl: groupImg,
  caption: "Kolektiv Veterinarske postaje Trebnje"
};

export const getDirector = () => teamMembers.find((m) => m.isDirector);
