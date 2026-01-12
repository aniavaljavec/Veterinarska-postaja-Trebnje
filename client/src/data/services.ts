export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    id: "ambulanta",
    icon: "PawPrint",
    title: "Ambulanta za male živali",
    description:
      "Pregledi, cepljenja, diagnostika in zdravljenje za pse, mačke in druge male živali. Nudimo strokovno oskrbo v sodobno opremljeni ambulanti.",
  },
  {
    id: "teren",
    icon: "Truck",
    title: "Terenske storitve",
    description:
      "Veterinarske storitve na vašem domu ali kmetiji. Oskrba goveda, konj, prašičev, drobnice in drugih rejnih živali.",
  },
  {
    id: "kirurgija",
    icon: "Scissors",
    title: "Kirurgija",
    description:
      "Operativni posegi in kirurške storitve. Sterilizacije, kastracije, odstranjevanje tumorjev in drugi kirurški posegi.",
  },
  {
    id: "preventiva",
    icon: "Shield",
    title: "Preventiva",
    description:
      "Cepljenje, razparazitenje in preventivni pregledi. Poskrbimo za dolgotrajno zdravje vaših živali s preventivnimi ukrepi.",
  },
  {
    id: "diagnostika",
    icon: "Microscope",
    title: "Diagnostika",
    description:
      "Laboratorijske preiskave, RTG in UZ diagnostika. Sodobna diagnostična oprema za natančno odkrivanje bolezni.",
  },
  {
    id: "lekarna",
    icon: "Pill",
    title: "Veterinarska lekarna",
    description:
      "Veterinarska lekarna z zdravili in pripravki za živali. Strokovno svetovanje pri izbiri ustreznih preparatov.",
  },
];
