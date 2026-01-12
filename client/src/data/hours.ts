export interface WorkingHours {
  day: string;
  openTime: string;
  closeTime: string;
  isClosed: boolean;
}

export const workingHours: WorkingHours[] = [
  { day: "Ponedeljek", openTime: "7:00", closeTime: "19:00", isClosed: false },
  { day: "Torek", openTime: "7:00", closeTime: "19:00", isClosed: false },
  { day: "Sreda", openTime: "7:00", closeTime: "19:00", isClosed: false },
  { day: "Četrtek", openTime: "7:00", closeTime: "19:00", isClosed: false },
  { day: "Petek", openTime: "7:00", closeTime: "19:00", isClosed: false },
  { day: "Sobota", openTime: "8:00", closeTime: "12:00", isClosed: false },
  { day: "Nedelja", openTime: "", closeTime: "", isClosed: true },
];

export const emergencyContacts = {
  mainPhone: "07 348 2120",
  emergencyPhone: "041 627 728",
  email: "info@veterina-trebnje.si",
};

export const clinicAddress = {
  name: "Veterinarska postaja Trebnje d.o.o.",
  street: "Obrtniška ulica 11",
  city: "8210 Trebnje",
  country: "Slovenija",
};
