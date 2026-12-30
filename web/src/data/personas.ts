import type { Application, EventKind, PersonaId, Profile } from "../lib/types";

export const PERSONAS: Record<PersonaId, { name: string; first: string; profile: Profile }> = {
  lucia: {
    name: "Lucía Ferrer",
    first: "Lucía",
    profile: {
      german: "B1",
      english: "C1",
      degree: "no",
      permit: "free",
      city: "Leipzig",
      experience: { office: 5, warehouse: 0 },
    },
  },
  arjun: {
    name: "Arjun Mehta",
    first: "Arjun",
    profile: {
      german: "A2",
      english: "B2",
      degree: "no",
      permit: "limited",
      city: "Leipzig",
      experience: { office: 0, warehouse: 6 },
    },
  },
};

const DAY = 86_400_000;

/** Dates are relative to the first visit, so the demo never looks out of date. */
export function seedApplications(persona: PersonaId, now: number): Application[] {
  const at = (days: number, hour = 10) => {
    const d = new Date(now + days * DAY);
    d.setHours(hour, 0, 0, 0);
    return d.toISOString();
  };
  const ev = (kind: EventKind, days: number) => ({ kind, at: at(days) });

  if (persona === "arjun") {
    return [
      {
        id: "tannwald",
        company: "Tannwald Baustoffe",
        title: "Schichtleiter Lager (m/w/d)",
        textLang: "de",
        city: "Leipzig",
        status: "saved",
        mailDemo: true,
        titleTr: { es: "Responsable de turno en almacén", en: "Warehouse shift lead", de: "Schichtleitung Lager" },
        deadline: at(3, 23),
        cv: "CV_Arjun_Mehta_Lager.pdf",
        events: [ev("saved", -2)],
      },
      {
        id: "fliederhof",
        company: "Fliederhof Seniorenresidenz",
        title: "Mitarbeiter Haustechnik (m/w/d)",
        textLang: "de",
        city: "Leipzig",
        status: "sent",
        titleTr: {
          es: "Mantenimiento del edificio",
          en: "Building maintenance assistant",
          de: "Mitarbeit Haustechnik",
        },
        cv: "CV_Arjun_Mehta.pdf",
        proof: "Eingangsbestaetigung_Fliederhof.pdf",
        events: [ev("saved", -14), ev("sent", -12), ev("confirmation", -12)],
      },
    ];
  }
  return [
    {
      id: "morgenkranich",
      company: "Morgenkranich Logistik",
      title: "Assistenz Disposition (m/w/d)",
      textLang: "de",
      city: "Magdeburg",
      status: "interview",
      titleTr: {
        es: "Asistente de planificación de transporte",
        en: "Dispatch office assistant",
        de: "Assistenz Disposition",
      },
      interviewAt: at(6, 14),
      cv: "CV_Lucia_Ferrer_Disposition.pdf",
      proof: "Eingangsbestaetigung_Morgenkranich.pdf",
      events: [ev("saved", -17), ev("sent", -16), ev("confirmation", -16), ev("invited", -1)],
    },
    {
      id: "tannwald",
      company: "Tannwald Optik",
      title: "Mitarbeiter Kundenservice (m/w/d)",
      textLang: "de",
      city: "Leipzig",
      status: "saved",
      mailDemo: true,
      titleTr: { es: "Atención al cliente", en: "Customer service assistant", de: "Mitarbeit Kundenservice" },
      deadline: at(3, 23),
      cv: "CV_Lucia_Ferrer_Kundenservice.pdf",
      events: [ev("saved", -2)],
    },
    {
      id: "wiesengrund",
      company: "Wiesengrund Verlag",
      title: "Administrative Assistant (m/f/d)",
      textLang: "en",
      city: "Leipzig",
      status: "sent",
      titleTr: { es: "Asistente administrativa", en: "Administrative assistant", de: "Assistenz Verwaltung" },
      cv: "CV_Lucia_Ferrer.pdf",
      proof: "Eingangsbestaetigung_Wiesengrund.pdf",
      events: [ev("saved", -13), ev("sent", -12), ev("confirmation", -12)],
    },
    {
      id: "fliederhof",
      company: "Fliederhof Seniorenresidenz",
      title: "Empfang (m/w/d)",
      textLang: "de",
      city: "Leipzig",
      status: "rejected",
      titleTr: { es: "Recepción", en: "Receptionist", de: "Empfang" },
      cv: "CV_Lucia_Ferrer.pdf",
      proof: "Eingangsbestaetigung_Fliederhof.pdf",
      events: [ev("saved", -41), ev("sent", -40), ev("confirmation", -39), ev("rejected", -24)],
    },
  ];
}
