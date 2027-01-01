import type { Lang } from "@/lib/types";

interface Section {
  title: string;
  text: string[];
  /** Followed by the choice about the statistics. */
  choice?: true;
}

export const UPDATED = "2027-01-01";
export const HOST_PRIVACY = "https://www.cloudflare.com/privacypolicy/";

/** Kept apart from the interface texts, so that the browser does not download it with every page. */
export const PRIVACY: Record<Lang, Section[]> = {
  en: [
    {
      title: "In short",
      text: [
        "No account and no advertising. We count visits and a few actions without cookies and without knowing who you are. Only if you agree do we also use cookies and record visits. You decide below.",
      ],
    },
    {
      title: "Who is responsible",
      text: ["David Lescano. The address and the e-mail are in the legal notice."],
    },
    {
      title: "When you open a page",
      text: [
        "The site is hosted by Cloudflare, Inc. (United States), which delivers it from data centres around the world. To deliver a page and keep the service secure, Cloudflare processes your IP address, the time, the page and details about your browser.",
        "The legal basis is the legitimate interest in a working and secure site (Art. 6(1)(f) GDPR). Cloudflare states that it takes part in the EU-US Data Privacy Framework and uses the EU standard contractual clauses. We do not keep a log of visits ourselves. Cloudflare explains how it handles this data in its privacy policy.",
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
      title: "Visitor statistics",
      text: [
        "We use PostHog (PostHog, Inc., United States) to learn which pages are useful. The data is stored on servers in Frankfurt, Germany. When you open a page or use a function, your browser sends the page, its language, the kind of device, the country, the website you came from and the action, for example “saved a posting”. We never send what you type. Cloudflare works out the country from your IP address.",
        "As with every request, PostHog also receives your IP address and details about your browser. From these it works out a code without your name that recognises your visits on the same day. According to PostHog, the IP address is not stored with the statistics, and the key for the code is deleted, so that visits on different days cannot be linked. If data is processed in the United States, PostHog states that it takes part in the EU-US Data Privacy Framework and uses the EU standard contractual clauses. The statistics are kept for up to one year.",
        "The legal basis is the legitimate interest in improving the site (Art. 6(1)(f) GDPR). You can object at any time: choose “Nothing” below. We also respect browsers that send the Global Privacy Control signal: then we count nothing and ask nothing.",
      ],
    },
    {
      title: "Only if you agree",
      text: [
        "With your consent, PostHog also sets a cookie and saves data in your browser, for up to one year. They hold a random number that recognises you when you come back, not your name. We then also see where you click and scroll, how fast pages load, your approximate location, and a recording of your visit: what was on the screen and how you moved through it. What you type into a field is hidden in the recording. It never includes your camera, your microphone or other pages.",
        "Recordings are deleted after 30 days at the latest, the other statistics after up to one year. The legal basis is your consent (Art. 6(1)(a) GDPR and § 25(1) TDDDG).",
        "You can take your consent back here at any time. We then delete the cookie and the data in your browser. What was done before stays lawful. Klopfo works the same whatever you choose.",
      ],
      choice: true,
    },
    {
      title: "When you write to us",
      text: [
        "If you use the contact form or send an e-mail, we use your address and your message only to answer you (Art. 6(1)(f) GDPR, or (b) when it is about a contract). Cloudflare passes messages from the form on to our mailbox and may keep a copy for about seven days. To stop misuse, it also counts how many messages come from one IP address within a minute.",
        "Our mailbox is at Zoho (Zoho Corporation GmbH, Germany), in its EU data centre. Zoho states that data may also be processed in other countries where it operates, for example for support, and that it then uses contracts based on the EU standard contractual clauses.",
        "We delete messages at the latest 6 months after the last message, unless the law requires us to keep them. You can ask us to delete them earlier.",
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
        "Sin cuenta y sin publicidad. Contamos las visitas y algunas acciones sin cookies y sin saber quién eres. Solo si aceptas usamos también cookies y grabamos visitas. Tú decides más abajo.",
      ],
    },
    {
      title: "Quién es responsable",
      text: ["David Lescano. La dirección y el correo están en el aviso legal."],
    },
    {
      title: "Cuando abres una página",
      text: [
        "El sitio está alojado en Cloudflare, Inc. (Estados Unidos), que lo entrega desde centros de datos de todo el mundo. Para entregar una página y mantener seguro el servicio, Cloudflare trata tu dirección IP, la hora, la página y datos de tu navegador.",
        "La base legal es el interés legítimo en que el sitio funcione y sea seguro (art. 6.1.f del RGPD). Cloudflare declara que participa en el Marco de Privacidad de Datos UE-EE. UU. y que usa las cláusulas contractuales tipo de la UE. Nosotros no guardamos un registro de las visitas. Cloudflare explica cómo trata estos datos en su política de privacidad.",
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
      title: "Estadísticas de visitas",
      text: [
        "Usamos PostHog (PostHog, Inc., Estados Unidos) para saber qué páginas son útiles. Los datos se guardan en servidores de Fráncfort, Alemania. Cuando abres una página o usas una función, tu navegador envía la página, su idioma, el tipo de dispositivo, el país, el sitio desde el que llegaste y la acción, por ejemplo «guardó una oferta». Nunca enviamos lo que escribes. Cloudflare deduce el país a partir de tu dirección IP.",
        "Como en cualquier conexión, PostHog también recibe tu dirección IP y datos de tu navegador. Con ellos calcula un código sin tu nombre que reconoce tus visitas de un mismo día. Según PostHog, la dirección IP no se guarda con las estadísticas y la clave del código se borra, de modo que no se pueden relacionar visitas de días distintos. Si se tratan datos en Estados Unidos, PostHog declara que participa en el Marco de Privacidad de Datos UE-EE. UU. y que usa las cláusulas contractuales tipo de la UE. Las estadísticas se guardan hasta un año.",
        "La base legal es el interés legítimo en mejorar el sitio (art. 6.1.f del RGPD). Puedes oponerte cuando quieras: elige «Nada» más abajo. También respetamos los navegadores que envían la señal Global Privacy Control: en ese caso no contamos ni preguntamos nada.",
      ],
    },
    {
      title: "Solo si aceptas",
      text: [
        "Con tu consentimiento, PostHog también guarda una cookie y datos en tu navegador, hasta un año. Contienen un número al azar que te reconoce cuando vuelves, no tu nombre. Así vemos también dónde haces clic y hasta dónde bajas, cuánto tardan en cargar las páginas, tu ubicación aproximada y una grabación de tu visita: qué había en la pantalla y cómo te moviste por ella. Lo que escribes en un campo queda oculto en la grabación. Nunca incluye tu cámara, tu micrófono ni otras páginas.",
        "Las grabaciones se borran como máximo a los 30 días; las demás estadísticas, como máximo al año. La base legal es tu consentimiento (art. 6.1.a del RGPD y § 25.1 TDDDG).",
        "Puedes retirar tu consentimiento aquí cuando quieras. Entonces borramos la cookie y los datos de tu navegador. Lo hecho hasta ese momento sigue siendo lícito. Klopfo funciona igual, elijas lo que elijas.",
      ],
      choice: true,
    },
    {
      title: "Cuando nos escribes",
      text: [
        "Si usas el formulario de contacto o envías un correo, usamos tu dirección y tu mensaje solo para responderte (art. 6.1.f del RGPD, o 6.1.b si se trata de un contrato). Cloudflare envía los mensajes del formulario a nuestro correo y puede guardar una copia durante unos siete días. Para evitar abusos, también cuenta cuántos mensajes llegan desde una misma dirección IP en un minuto.",
        "Nuestro correo está en Zoho (Zoho Corporation GmbH, Alemania), en su centro de datos de la UE. Zoho declara que los datos también pueden tratarse en otros países donde opera, por ejemplo para dar soporte, y que en ese caso usa contratos basados en las cláusulas contractuales tipo de la UE.",
        "Borramos los mensajes como máximo 6 meses después del último mensaje, salvo que la ley nos obligue a conservarlos. Puedes pedirnos que los borremos antes.",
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
        "Kein Konto und keine Werbung. Wir zählen Besuche und einige Aktionen ohne Cookies und ohne zu wissen, wer du bist. Nur wenn du zustimmst, verwenden wir auch Cookies und zeichnen Besuche auf. Das entscheidest du unten.",
      ],
    },
    {
      title: "Wer verantwortlich ist",
      text: ["David Lescano. Anschrift und E-Mail-Adresse stehen im Impressum."],
    },
    {
      title: "Wenn du eine Seite öffnest",
      text: [
        "Die Website wird von Cloudflare, Inc. (USA) gehostet und aus Rechenzentren in aller Welt ausgeliefert. Um eine Seite auszuliefern und den Dienst sicher zu halten, verarbeitet Cloudflare deine IP-Adresse, die Uhrzeit, die Seite und Angaben zu deinem Browser.",
        "Rechtsgrundlage ist das berechtigte Interesse an einer funktionierenden und sicheren Website (Art. 6 Abs. 1 lit. f DSGVO). Cloudflare gibt an, am EU-US Data Privacy Framework teilzunehmen und die Standardvertragsklauseln der EU zu verwenden. Wir selbst führen kein Protokoll der Besuche. Wie Cloudflare mit diesen Daten umgeht, steht in dessen Datenschutzerklärung.",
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
      title: "Besucherstatistik",
      text: [
        "Wir verwenden PostHog (PostHog, Inc., USA), um zu erfahren, welche Seiten nützlich sind. Die Daten werden auf Servern in Frankfurt gespeichert. Wenn du eine Seite öffnest oder eine Funktion nutzt, sendet dein Browser die Seite, ihre Sprache, die Art des Geräts, das Land, die Website, von der du kommst, und die Aktion, zum Beispiel „Anzeige gespeichert“. Was du eintippst, senden wir nie. Das Land ermittelt Cloudflare aus deiner IP-Adresse.",
        "Wie bei jeder Verbindung erhält PostHog auch deine IP-Adresse und Angaben zu deinem Browser. Daraus wird ein Code ohne deinen Namen berechnet, der deine Besuche am selben Tag wiedererkennt. Laut PostHog wird die IP-Adresse nicht mit der Statistik gespeichert und der Schlüssel für den Code gelöscht, sodass sich Besuche an verschiedenen Tagen nicht verbinden lassen. Falls Daten in den USA verarbeitet werden, gibt PostHog an, am EU-US Data Privacy Framework teilzunehmen und die Standardvertragsklauseln der EU zu verwenden. Die Statistik wird bis zu einem Jahr aufbewahrt.",
        "Rechtsgrundlage ist das berechtigte Interesse, die Website zu verbessern (Art. 6 Abs. 1 lit. f DSGVO). Du kannst jederzeit widersprechen: Wähle unten „Nichts“. Wir beachten auch Browser, die das Signal Global Privacy Control senden: Dann zählen und fragen wir nichts.",
      ],
    },
    {
      title: "Nur wenn du zustimmst",
      text: [
        "Mit deiner Einwilligung setzt PostHog auch ein Cookie und speichert Daten in deinem Browser, bis zu einem Jahr lang. Sie enthalten eine zufällige Nummer, die dich bei deinem nächsten Besuch wiedererkennt, nicht deinen Namen. Dann sehen wir auch, wo du klickst und wie weit du scrollst, wie schnell die Seiten laden, deinen ungefähren Standort und eine Aufzeichnung deines Besuchs: was auf dem Bildschirm war und wie du dich darin bewegt hast. Was du in ein Feld eintippst, ist in der Aufzeichnung verborgen. Kamera, Mikrofon und andere Seiten sind nie dabei.",
        "Aufzeichnungen werden spätestens nach 30 Tagen gelöscht, die übrige Statistik nach bis zu einem Jahr. Rechtsgrundlage ist deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG).",
        "Du kannst deine Einwilligung hier jederzeit widerrufen. Dann löschen wir das Cookie und die Daten in deinem Browser. Was bis dahin geschehen ist, bleibt rechtmäßig. Klopfo funktioniert gleich, egal wie du dich entscheidest.",
      ],
      choice: true,
    },
    {
      title: "Wenn du uns schreibst",
      text: [
        "Wenn du das Kontaktformular nutzt oder eine E-Mail schickst, verwenden wir deine Adresse und deine Nachricht nur, um dir zu antworten (Art. 6 Abs. 1 lit. f DSGVO oder lit. b, wenn es um einen Vertrag geht). Cloudflare leitet Nachrichten aus dem Formular an unser Postfach weiter und kann etwa sieben Tage lang eine Kopie aufbewahren. Um Missbrauch zu verhindern, wird dabei auch gezählt, wie viele Nachrichten innerhalb einer Minute von einer IP-Adresse kommen.",
        "Unser Postfach liegt bei Zoho (Zoho Corporation GmbH, Deutschland), im Rechenzentrum in der EU. Zoho gibt an, dass Daten auch in anderen Ländern verarbeitet werden können, in denen Zoho tätig ist, zum Beispiel für den Support, und dass dann Verträge auf Grundlage der Standardvertragsklauseln der EU gelten.",
        "Wir löschen Nachrichten spätestens 6 Monate nach der letzten Nachricht, außer wenn wir sie gesetzlich aufbewahren müssen. Du kannst uns bitten, sie früher zu löschen.",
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
