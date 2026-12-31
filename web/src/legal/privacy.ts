import type { Lang } from "@/lib/types";

interface Section {
  title: string;
  text: string[];
}

export const UPDATED = "2026-12-31";
export const HOST_PRIVACY = "https://www.netlify.com/privacy/";

/** Kept apart from the interface texts, so that the browser does not download it with every page. */
export const PRIVACY: Record<Lang, Section[]> = {
  en: [
    {
      title: "In short",
      text: [
        "No account, no cookies, no advertising and no visitor statistics. What you do in the demo stays in your browser.",
      ],
    },
    {
      title: "Who is responsible",
      text: ["David Lescano. The address and the e-mail are in the legal notice."],
    },
    {
      title: "When you open a page",
      text: [
        "The site is hosted by Netlify, Inc. in the United States. To deliver a page and keep the service secure, Netlify processes your IP address, the time, the page and details about your browser.",
        "The legal basis is the legitimate interest in a working and secure site (Art. 6(1)(f) GDPR). Netlify states that it takes part in the EU-US Data Privacy Framework and uses the EU standard contractual clauses. How long it keeps this data is set out in its privacy statement.",
      ],
    },
    {
      title: "What the demo saves",
      text: [
        "Your language, the example profile and what you do in the demo are saved only in your browser, so that they are still there when you come back. The saved data is not sent to us. This storage is needed for the demo to work (§ 25(2) TDDDG).",
        "“Restart the demo” resets the examples. Deleting the site data in your browser removes everything.",
      ],
    },
    {
      title: "When you write to us",
      text: [
        "If you use the contact form or send an e-mail, we use your address and your message only to answer you (Art. 6(1)(f) GDPR, or (b) when it is about a contract). Messages from the form are stored at Netlify and forwarded to our mailbox.",
        "We delete them at the latest 6 months after the last message, unless the law requires us to keep them. You can ask us to delete them earlier.",
      ],
    },
    {
      title: "Your rights",
      text: [
        "You can ask for access to your data, its correction, deletion, restriction or transfer, and you can object to its use. A message is enough.",
        "You can also complain to a data protection authority, for example the one where you live.",
      ],
    },
  ],
  es: [
    {
      title: "En pocas palabras",
      text: [
        "Sin cuenta, sin cookies, sin publicidad y sin estadísticas de visitas. Lo que haces en la demo queda en tu navegador.",
      ],
    },
    {
      title: "Quién es responsable",
      text: ["David Lescano. La dirección y el correo están en el aviso legal."],
    },
    {
      title: "Cuando abres una página",
      text: [
        "El sitio está alojado en Netlify, Inc., en Estados Unidos. Para entregar una página y mantener seguro el servicio, Netlify trata tu dirección IP, la hora, la página y datos de tu navegador.",
        "La base legal es el interés legítimo en que el sitio funcione y sea seguro (art. 6.1.f del RGPD). Netlify declara que participa en el Marco de Privacidad de Datos UE-EE. UU. y que usa las cláusulas contractuales tipo de la UE. Cuánto tiempo guarda estos datos figura en su declaración de privacidad.",
      ],
    },
    {
      title: "Qué guarda la demo",
      text: [
        "Tu idioma, el perfil de ejemplo y lo que haces en la demo se guardan solo en tu navegador, para que sigan ahí cuando vuelvas. Esos datos guardados no nos llegan. Este almacenamiento es necesario para que la demo funcione (§ 25.2 TDDDG).",
        "«Reiniciar la demo» restablece los ejemplos. Si borras los datos del sitio en tu navegador, se elimina todo.",
      ],
    },
    {
      title: "Cuando nos escribes",
      text: [
        "Si usas el formulario de contacto o envías un correo, usamos tu dirección y tu mensaje solo para responderte (art. 6.1.f del RGPD, o 6.1.b si se trata de un contrato). Los mensajes del formulario se guardan en Netlify y se reenvían a nuestro correo.",
        "Los borramos como máximo 6 meses después del último mensaje, salvo que la ley nos obligue a conservarlos. Puedes pedirnos que los borremos antes.",
      ],
    },
    {
      title: "Tus derechos",
      text: [
        "Puedes pedir acceso a tus datos, su corrección, eliminación, limitación o entrega, y puedes oponerte a su uso. Alcanza con un mensaje.",
        "También puedes reclamar ante una autoridad de protección de datos, por ejemplo la del lugar donde vives.",
      ],
    },
  ],
  de: [
    {
      title: "Kurz gesagt",
      text: [
        "Kein Konto, keine Cookies, keine Werbung und keine Besucherstatistik. Was du in der Demo machst, bleibt in deinem Browser.",
      ],
    },
    {
      title: "Wer verantwortlich ist",
      text: ["David Lescano. Anschrift und E-Mail-Adresse stehen im Impressum."],
    },
    {
      title: "Wenn du eine Seite öffnest",
      text: [
        "Die Website wird von Netlify, Inc. in den USA gehostet. Um eine Seite auszuliefern und den Dienst sicher zu halten, verarbeitet Netlify deine IP-Adresse, die Uhrzeit, die Seite und Angaben zu deinem Browser.",
        "Rechtsgrundlage ist das berechtigte Interesse an einer funktionierenden und sicheren Website (Art. 6 Abs. 1 lit. f DSGVO). Netlify gibt an, am EU-US Data Privacy Framework teilzunehmen und die Standardvertragsklauseln der EU zu verwenden. Wie lange Netlify diese Daten speichert, steht in dessen Datenschutzerklärung.",
      ],
    },
    {
      title: "Was die Demo speichert",
      text: [
        "Deine Sprache, das Beispielprofil und was du in der Demo machst, werden nur in deinem Browser gespeichert, damit alles noch da ist, wenn du wiederkommst. Die gespeicherten Daten erhalten wir nicht. Die Speicherung ist nötig, damit die Demo funktioniert (§ 25 Abs. 2 TDDDG).",
        "„Demo neu starten“ setzt die Beispiele zurück. Wenn du die Websitedaten in deinem Browser löschst, ist alles weg.",
      ],
    },
    {
      title: "Wenn du uns schreibst",
      text: [
        "Wenn du das Kontaktformular nutzt oder eine E-Mail schickst, verwenden wir deine Adresse und deine Nachricht nur, um dir zu antworten (Art. 6 Abs. 1 lit. f DSGVO oder lit. b, wenn es um einen Vertrag geht). Nachrichten aus dem Formular werden bei Netlify gespeichert und an unser Postfach weitergeleitet.",
        "Wir löschen sie spätestens 6 Monate nach der letzten Nachricht, außer wenn wir sie gesetzlich aufbewahren müssen. Du kannst uns bitten, sie früher zu löschen.",
      ],
    },
    {
      title: "Deine Rechte",
      text: [
        "Du kannst Auskunft über deine Daten verlangen, sie berichtigen, löschen, einschränken oder übertragen lassen und ihrer Nutzung widersprechen. Eine Nachricht genügt.",
        "Du kannst dich auch bei einer Datenschutzbehörde beschweren, zum Beispiel an deinem Wohnort.",
      ],
    },
  ],
};
