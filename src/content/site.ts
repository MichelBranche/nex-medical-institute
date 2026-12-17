export const site = {
  name: "NEX Medical Institute",
  url: "https://nex-medical-institute.vercel.app",
  year: "2026",
  demoShort: "Progetto dimostrativo. Non è una struttura sanitaria operativa.",
  demoLong:
    "NEX Medical Institute è una dimostrazione. Nomi, ritratti, recapiti, orari e indirizzo sono segnaposto: non identificano una sede, un ente o dei professionisti reali.",
} as const;

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

const wide = { width: 1672, height: 941 } as const;
const square = { width: 1254, height: 1254 } as const;
const portrait = { width: 1120, height: 1400 } as const;

export const photos = {
  reception: {
    src: "/images/01-Ambienti/01-reception/reception-main.webp",
    alt: "Reception dimostrativa con bancone in pietra, poltrona bordeaux e sala d’attesa vetrata.",
    ...wide,
  },
  corridor: {
    src: "/images/01-Ambienti/01-reception/clinic-corridor.webp",
    alt: "Corridoio dimostrativo della clinica, con pareti chiare e luce naturale.",
    ...wide,
  },
  architecture: {
    src: "/images/01-Ambienti/02-architettura/architectural-detail.webp",
    alt: "Hall dimostrativa con divano in velluto bordeaux e colonne in travertino.",
    ...wide,
  },
  waiting: {
    src: "/images/01-Ambienti/03-spazi-comuni/waiting-room.webp",
    alt: "Sala d’attesa dimostrativa, con sedute chiare e luce laterale.",
    ...wide,
  },
  dentalAnatomy: {
    src: "/images/02-specializzazioni/01-odontoiatria/dental-anatomy.webp",
    alt: "Dettaglio di un dente, immagine di apertura dell’area odontoiatrica.",
    ...square,
  },
  heartAnatomy: {
    src: "/images/02-specializzazioni/02-cardiologia/heart-anatomy.webp",
    alt: "Modello anatomico del cuore, immagine di apertura dell’area cardiologica.",
    ...square,
  },
  spineAnatomy: {
    src: "/images/02-specializzazioni/03-ortopedia/spine-anatomy.webp",
    alt: "Dettaglio della colonna vertebrale, immagine di apertura dell’area ortopedica.",
    ...square,
  },
  skin: {
    src: "/images/02-specializzazioni/04-dermatologia/skin-texture.webp",
    alt: "Dettaglio della pelle, immagine di apertura dell’area dermatologica.",
    ...square,
  },
  psychologyStill: {
    src: "/images/02-specializzazioni/05-psicologia/psychology-care.webp",
    alt: "Tessuto chiaro e bordeaux in controluce, immagine di apertura dell’area di psicologia.",
    ...square,
  },
  checkup: {
    src: "/images/03-prevenzione/01-check-up/complete-checkup.webp",
    alt: "Studio anatomico del torace, immagine del percorso di check-up.",
    ...square,
  },
  women: {
    src: "/images/03-prevenzione/02-prevenzione-donna/women-health.webp",
    alt: "Immagine del percorso di prevenzione dedicato alla salute della donna.",
    ...square,
  },
  men: {
    src: "/images/03-prevenzione/03-prevenzione-uomo/men-health.webp",
    alt: "Immagine del percorso di prevenzione dedicato alla salute dell’uomo.",
    ...square,
  },
  mri: {
    src: "/images/04-diagnostica/01-diagnostica-avanzata/mri-scanner.webp",
    alt: "Sala dimostrativa con tomografo di risonanza magnetica e lettino.",
    ...wide,
  },
  marco: {
    src: "/images/05-equipe-medica/01-cardiologia/marco-rinaldi.webp",
    alt: "Ritratto dimostrativo di Marco Rinaldi, figura associata alla cardiologia.",
    ...portrait,
  },
  elena: {
    src: "/images/05-equipe-medica/02-odontoiatria/elena-moretti.webp",
    alt: "Ritratto dimostrativo di Elena Moretti, figura associata all’odontoiatria.",
    ...portrait,
  },
  paolo: {
    src: "/images/05-equipe-medica/03-ortopedia/paolo-conti.webp",
    alt: "Ritratto dimostrativo di Paolo Conti, figura associata all’ortopedia.",
    ...portrait,
  },
  giulia: {
    src: "/images/05-equipe-medica/04-dermatologia/giulia-serra.webp",
    alt: "Ritratto dimostrativo di Giulia Serra, figura associata alla dermatologia.",
    ...portrait,
  },
  andrea: {
    src: "/images/05-equipe-medica/04-psicologia/psychologist-portrait.webp",
    alt: "Ritratto dimostrativo di Andrea Ferri, figura associata alla psicologia.",
    ...portrait,
  },
  dentalRoom: {
    src: "/images/06-ambulatori/01-odontoiatria/dental-room.webp",
    alt: "Ambulatorio odontoiatrico dimostrativo, con riunito e luce operatoria.",
    ...wide,
  },
  cardiologyRoom: {
    src: "/images/06-ambulatori/02-cardiologia/cardiology-room.webp",
    alt: "Ambulatorio cardiologico dimostrativo, con lettino e postazione visita.",
    ...wide,
  },
  dermatologyRoom: {
    src: "/images/06-ambulatori/03-dermatologia/dermatology-room.webp",
    alt: "Ambulatorio dermatologico dimostrativo, con lettino e luce diffusa.",
    ...wide,
  },
  physiotherapyRoom: {
    src: "/images/06-ambulatori/04-fisioterapia/physiotherapy-room.webp",
    alt: "Stanza dimostrativa per il recupero del movimento, con lettino e spazio libero.",
    ...wide,
  },
  examinationRoom: {
    src: "/images/06-ambulatori/05-visite-specialistiche/medical-examination-room.webp",
    alt: "Stanza visite dimostrativa, con scrivania e lettino.",
    ...wide,
  },
  laboratory: {
    src: "/images/06-ambulatori/06-laboratorio/diagnostic-laboratory.webp",
    alt: "Laboratorio dimostrativo, con bancone e strumentazione da banco.",
    ...wide,
  },
  psychologyRoom: {
    src: "/images/06-ambulatori/07-psicologia/psychology-room.webp",
    alt: "Stanza dimostrativa per i colloqui, con due poltrone e luce calda.",
    ...wide,
  },
} satisfies Record<string, Photo>;

export const specialtySlugs = ["odontoiatria", "cardiologia", "ortopedia", "dermatologia", "psicologia"] as const;
export type SpecialtySlug = (typeof specialtySlugs)[number];

export type LineIconName = "stethoscope" | "scan" | "team" | "path" | "heart" | "venus" | "mars";

export type Doctor = {
  id: string;
  honorific: "Dott." | "Dott.ssa";
  name: string;
  specialtySlug: SpecialtySlug;
  specialty: string;
  portrait: Photo;
  intro: string;
  focus: string[];
};

export type Specialty = {
  slug: SpecialtySlug;
  name: string;
  cardText: string;
  summary: string;
  servicesTitle: string;
  servicesLede: string;
  services: string[];
  visit: string;
  image: Photo;
  room: Photo;
  roomCaption: string;
  seo: string;
};

const disclaimer =
  "Contenuto dimostrativo. Non descrive prestazioni disponibili, non indica qualifiche e non sostituisce il parere di un professionista sanitario.";

export const doctors: Record<SpecialtySlug, Doctor> = {
  cardiologia: {
    id: "marco-rinaldi",
    honorific: "Dott.",
    name: "Marco Rinaldi",
    specialtySlug: "cardiologia",
    specialty: "Cardiologia",
    portrait: photos.marco,
    intro:
      "Figura associata all’area di cardiologia. Nella demo accompagna il racconto della visita e del confronto sui fattori che influiscono sulla salute del cuore. Non sono indicate lauree, specializzazioni, iscrizioni a ordini o affiliazioni.",
    focus: ["Visita e ascolto della storia riferita", "Prevenzione cardiovascolare", "Rapporto con gli eventuali esami"],
  },
  odontoiatria: {
    id: "elena-moretti",
    honorific: "Dott.ssa",
    name: "Elena Moretti",
    specialtySlug: "odontoiatria",
    specialty: "Odontoiatria",
    portrait: photos.elena,
    intro:
      "Figura associata all’odontoiatria. Nella demo rappresenta il dialogo su prevenzione, igiene e riabilitazione della bocca. Il profilo non riporta titoli, abilitazioni o una attività clinica reale.",
    focus: ["Controlli e igiene orale", "Funzione ed estetica della bocca", "Spiegazione delle opzioni, caso per caso"],
  },
  ortopedia: {
    id: "paolo-conti",
    honorific: "Dott.",
    name: "Paolo Conti",
    specialtySlug: "ortopedia",
    specialty: "Ortopedia",
    portrait: photos.paolo,
    intro:
      "Figura associata all’ortopedia e al recupero del movimento. Nella demo illustra una valutazione che parte dal disturbo riferito e dall’attività quotidiana, senza un protocollo riabilitativo preconfezionato.",
    focus: ["Dolore articolare e muscolare", "Conseguenze di traumi e sovraccarichi", "Indicazioni per il recupero del movimento"],
  },
  dermatologia: {
    id: "giulia-serra",
    honorific: "Dott.ssa",
    name: "Giulia Serra",
    specialtySlug: "dermatologia",
    specialty: "Dermatologia",
    portrait: photos.giulia,
    intro:
      "Figura associata alla dermatologia. Nella demo rappresenta l’osservazione della pelle e la scelta, insieme alla persona, di cosa controllare nel tempo. Nessuna credenziale è dichiarata.",
    focus: ["Visita della pelle e dei nei", "Variazioni da tenere d’occhio", "Controlli nel tempo, quando indicati"],
  },
  psicologia: {
    id: "andrea-ferri",
    honorific: "Dott.",
    name: "Andrea Ferri",
    specialtySlug: "psicologia",
    specialty: "Psicologia",
    portrait: photos.andrea,
    intro:
      "Figura associata alla psicologia. Nella demo rappresenta il colloquio di ascolto e di orientamento, non un metodo terapeutico né un ordine professionale. Il ritratto è illustrativo.",
    focus: ["Primo colloquio", "Momenti di cambiamento e di fatica", "Riservatezza del percorso"],
  },
};

export const teamOrder: SpecialtySlug[] = ["cardiologia", "odontoiatria", "ortopedia", "dermatologia", "psicologia"];

export function doctorName(doctor: Doctor) {
  return `${doctor.honorific} ${doctor.name}`;
}

export const specialties: Record<SpecialtySlug, Specialty> = {
  odontoiatria: {
    slug: "odontoiatria",
    name: "Odontoiatria",
    cardText: "Salute orale, estetica e riabilitazione dentale.",
    summary:
      "L’area segue la salute della bocca e dei denti, dal controllo periodico alla riabilitazione. La visita lascia spazio alle domande e alle scelte da fare insieme.",
    servicesTitle: "In visita si parte dalla bocca, non da un listino.",
    servicesLede: "Tre momenti ricorrenti, da adattare a chi si siede. Non sono un catalogo di prestazioni erogate.",
    services: [
      "Controllo della salute orale e delle gengive",
      "Igiene e indicazioni per la cura quotidiana",
      "Valutazione di un percorso di riabilitazione, se serve",
    ],
    visit:
      "Si comincia da ciò che la persona nota: un fastidio, un controllo rimandato, una domanda sull’estetica. L’esame della bocca viene spiegato mentre si fa. Gli approfondimenti, se servono, si scelgono dopo, non prima.",
    image: photos.dentalAnatomy,
    room: photos.dentalRoom,
    roomCaption: "Ambulatorio odontoiatrico della demo, con riunito e luce dedicata.",
    seo: "Scheda dimostrativa di odontoiatria: visita, prevenzione orale e ambulatorio. Nessuna prestazione reale.",
  },
  cardiologia: {
    slug: "cardiologia",
    name: "Cardiologia",
    cardText: "Prevenzione, diagnosi e cura delle patologie cardiovascolari.",
    summary:
      "L’area è dedicata al cuore e alla circolazione. In visita si ricostruisce la storia della persona e si valuta se un esame aggiunge davvero qualcosa.",
    servicesTitle: "Prima la storia, poi l’eventuale esame.",
    servicesLede: "La cardiologia della demo non pubblica un elenco di test. Descrive come si arriva, quando serve, a un approfondimento.",
    services: [
      "Visita cardiologica e lettura dei sintomi riferiti",
      "Conversazione sui fattori che pesano sulla salute del cuore",
      "Indicazione di un approfondimento solo se cambia la decisione",
    ],
    visit:
      "Pressione, fiato, familiarità, farmaci già in uso: sono i punti da cui si parte. Un tracciato o un’immagine non sono il biglietto d’ingresso. Si propongono se la visita li rende utili, e si dice a cosa servono.",
    image: photos.heartAnatomy,
    room: photos.cardiologyRoom,
    roomCaption: "Ambulatorio cardiologico della demo, con lettino e postazione per la visita.",
    seo: "Scheda dimostrativa di cardiologia: visita, prevenzione e ambulatorio. Senza esami o macchinari dichiarati.",
  },
  ortopedia: {
    slug: "ortopedia",
    name: "Ortopedia",
    cardText: "Cura e riabilitazione dell’apparato muscolo-scheletrico.",
    summary:
      "L’area riguarda ossa, articolazioni e movimento. La valutazione tiene insieme il dolore riferito, il gesto quotidiano e il margine di recupero.",
    servicesTitle: "Capire il movimento prima di indicare un percorso.",
    servicesLede: "Non c’è un protocollo unico per il ginocchio o per la schiena. C’è una visita che distingue ciò che va osservato da ciò che va approfondito.",
    services: [
      "Valutazione di dolore, rigidità o instabilità",
      "Inquadramento dopo un trauma o un sovraccarico",
      "Indicazioni per recuperare il movimento, condivise con la persona",
    ],
    visit:
      "Si guarda come la persona entra, si siede e si alza, poi si parla di quando il disturbo è comparso. La stanza di recupero della demo mostra lo spazio, non un ciclo di sedute. Numero, ritmo e obiettivi si decidono fuori da questa vetrina, con un professionista vero.",
    image: photos.spineAnatomy,
    room: photos.physiotherapyRoom,
    roomCaption: "Spazio dimostrativo per il recupero del movimento, associato all’ortopedia.",
    seo: "Scheda dimostrativa di ortopedia: valutazione del movimento e spazio di recupero. Nessun protocollo reale.",
  },
  dermatologia: {
    slug: "dermatologia",
    name: "Dermatologia",
    cardText: "Salute della pelle, diagnosi e trattamenti specialistici.",
    summary:
      "L’area osserva la pelle e come cambia nel tempo. La visita serve a distinguere ciò che va solo ricontrollato da ciò che merita un approfondimento.",
    servicesTitle: "Osservare, spiegare, decidere se tornare.",
    servicesLede: "La scheda non elenca laser, principi attivi o interventi. Resta sul piano della visita e del controllo.",
    services: [
      "Visita della pelle, dei nei e degli annessi",
      "Lettura di una variazione riferita dalla persona",
      "Indicazione di un controllo successivo, quando ha un senso",
    ],
    visit:
      "La persona indica cosa è comparso e da quanto. Lo specialista della demo — un profilo illustrativo — guarda, descrive ciò che vede e dice se basta attendere. Un trattamento, in una struttura vera, si discute dopo questa lettura, non al posto suo.",
    image: photos.skin,
    room: photos.dermatologyRoom,
    roomCaption: "Ambulatorio dermatologico della demo, con luce uniforme e lettino.",
    seo: "Scheda dimostrativa di dermatologia: visita della pelle e ambulatorio. Senza trattamenti o dispositivi dichiarati.",
  },
  psicologia: {
    slug: "psicologia",
    name: "Psicologia",
    cardText: "Ascolto e percorsi dedicati al benessere psicologico.",
    summary:
      "L’area offre colloqui di ascolto. Il primo incontro serve a capire la richiesta e a decidere insieme se proseguire, e con quale ritmo.",
    servicesTitle: "Un colloquio, non un programma già scritto.",
    servicesLede: "La demo non descrive un orientamento teorico né una durata standard. Descrive l’inizio di un percorso e la sua riservatezza.",
    services: [
      "Colloquio di conoscenza e di orientamento",
      "Spazio per un passaggio difficile o un periodo di fatica",
      "Eventuale prosieguo, con obiettivi detti ad alta voce",
    ],
    visit:
      "La stanza ha due poltrone e poco altro, di proposito. Si parla del motivo per cui la persona è lì. Alla fine del primo colloquio si può chiudere, oppure fissare un altro incontro. Non c’è un pacchetto di sedute in questa pagina.",
    image: photos.psychologyStill,
    room: photos.psychologyRoom,
    roomCaption: "Stanza dimostrativa per i colloqui di psicologia.",
    seo: "Scheda dimostrativa di psicologia: colloquio di ascolto e stanza dedicata. Nessun percorso terapeutico reale.",
  },
};

export function isSpecialtySlug(value: string): value is SpecialtySlug {
  return (specialtySlugs as readonly string[]).includes(value);
}

export const navigation = [
  { label: "Specializzazioni", href: "/specializzazioni" },
  { label: "Équipe", href: "/medici" },
  { label: "La struttura", href: "/la-clinica" },
  { label: "Diagnostica", href: "/diagnostica" },
  { label: "Prevenzione", href: "/prevenzione" },
  { label: "Contatti", href: "/contatti" },
] as const;

export const footerCopy = {
  tagline: "Salute, prevenzione e cura della persona.",
  navLabel: "Navigazione nel piè di pagina",
  infoLabel: "Informazioni",
  addressNote: "Indirizzo dimostrativo",
  extra: "Recapiti e indirizzo sono segnaposto.",
  rights: "Tutti i diritti riservati.",
  mainNav: "Navigazione principale",
} as const;

export const footerNav = [
  { label: "Specializzazioni", href: "/specializzazioni" },
  { label: "Équipe", href: "/medici" },
  { label: "La struttura", href: "/la-clinica" },
  { label: "Diagnostica", href: "/diagnostica" },
  { label: "Prevenzione", href: "/prevenzione" },
] as const;

export const legalNav = [
  { label: "Area paziente", href: "/area-paziente" },
  { label: "Domande frequenti", href: "/faq" },
  { label: "Privacy", href: "/privacy" },
  { label: "Cookie", href: "/cookie" },
  { label: "Note legali", href: "/note-legali" },
] as const;

export const contacts = {
  address: "Via Esempio 24, 20124 Milano (MI)",
  addressNote: "Indirizzo di fantasia. Non corrisponde a un edificio o a una sede aperta al pubblico.",
  phoneDisplay: "+39 02 1234 5678",
  phoneHref: "tel:+390212345678",
  email: "info@nexmedical.example",
  emailHref: "mailto:info@nexmedical.example",
  hours: [
    { label: "Lunedì – venerdì", value: "8:30 – 19:00" },
    { label: "Sabato", value: "9:00 – 13:00" },
  ],
  hoursNote: "Orari esemplificativi. Non c’è una segreteria che risponda.",
} as const;

export const ui = {
  skip: "Vai al contenuto",
  menu: "Menu",
  closeMenu: "Chiudi menu",
  breadcrumb: "Percorso di navigazione",
  home: "Home",
  book: "Prenota una visita",
  bookShort: "Prenota",
  allSpecialties: "Tutte le specializzazioni",
  meetTeam: "Conosci tutto il team",
  discoverClinic: "Scopri la struttura",
  discoverApproach: "Scopri il nostro approccio",
  discoverPaths: "Scopri i percorsi",
  discoverDiagnostics: "Scopri la diagnostica",
  requestVisit: "Richiedi un appuntamento",
  openProfile: "Scheda nell’équipe",
  openArea: "Apri la scheda",
  directions: "Indicazioni per la sede",
  backHome: "Torna alla homepage",
  readPrivacy: "Leggi l’informativa",
  demoBadge: "Dimostrazione",
  sheet: "Scheda dimostrativa",
} as const;

export const home = {
  seoTitle: "NEX Medical Institute | Salute, prevenzione e benessere",
  seoDescription:
    "Dimostrazione di un istituto medico polispecialistico: cinque aree, prevenzione, diagnostica e una prenotazione simulata. NEX non è una struttura operativa.",
  hero: {
    kicker: "Clinica polispecialistica",
    title: "Salute, prevenzione e benessere, in un unico centro.",
    lede: "Un centro medico polispecialistico che unisce competenze, tecnologie avanzate e un approccio personalizzato alla cura della persona.",
    image: photos.reception,
  },
  proof: [
    { icon: "stethoscope" as const, title: "Cinque aree", text: "specialistiche", href: "/specializzazioni" },
    { icon: "scan" as const, title: "Diagnostica", text: "per immagini e laboratorio", href: "/diagnostica" },
    { icon: "team" as const, title: "Équipe", text: "multidisciplinare", href: "/medici" },
    { icon: "path" as const, title: "Percorsi", text: "coordinati tra le aree", href: "/prevenzione" },
  ],
  specialties: {
    kicker: "Le nostre specializzazioni",
    title: "Cure specialistiche per ogni esigenza",
  },
  approach: {
    kicker: "Il nostro approccio",
    title: "Una visione integrata della salute",
    lede: "Mettiamo la persona al centro, con percorsi di cura coordinati e un’équipe di specialisti che lavora in sinergia.",
    points: ["Percorsi personalizzati", "Continuità di cura", "Tecnologie d’avanguardia", "Équipe coordinata"],
    image: photos.marco,
  },
  prevention: {
    kicker: "Prevenzione e check-up",
    title: "Percorsi dedicati al tuo benessere",
    lede: "Programmi di prevenzione e check-up personalizzati per monitorare la tua salute e intervenire in modo tempestivo.",
    cards: [
      {
        icon: "heart" as const,
        title: "Check-up completo",
        text: "Un quadro completo del tuo stato di salute.",
        image: photos.checkup,
      },
      {
        icon: "venus" as const,
        title: "Prevenzione donna",
        text: "Percorsi mirati per la salute femminile.",
        image: photos.women,
      },
      {
        icon: "mars" as const,
        title: "Prevenzione uomo",
        text: "Controlli dedicati alla salute maschile.",
        image: photos.men,
      },
    ],
  },
  diagnostics: {
    kicker: "Tecnologia e diagnostica",
    title: "Diagnostica avanzata, risultati affidabili",
    lede: "Immagini e analisi di laboratorio a supporto della visita. I tempi e gli esami si concordano con lo specialista: questa pagina non ne elenca i modelli.",
    image: photos.mri,
  },
  environments: {
    kicker: "Gli ambienti",
    title: "Spazi calmi, organizzati intorno alla visita",
    items: [
      { image: photos.corridor, caption: "Il corridoio che collega reception e ambulatori." },
      { image: photos.waiting, caption: "La sala d’attesa, separata dalle stanze di visita." },
      { image: photos.examinationRoom, caption: "Una stanza visite della dimostrazione." },
    ],
  },
  team: {
    kicker: "Il nostro team",
    title: "Professionisti al tuo fianco",
  },
};

export const appointment = {
  kicker: "Prenota una visita",
  title: "Inizia il tuo percorso di salute con NEX.",
  text: "Scegli l’area e lascia un recapito di esempio. Il modulo mostra come potrebbe chiudersi una richiesta: non fissa alcun appuntamento.",
  note: "Simulazione nel browser. Nessun dato viene inviato o salvato.",
  label: ui.book,
  href: "/prenota",
  image: photos.architecture,
};

export const pages = {
  specializzazioni: {
    eyebrow: "Aree cliniche",
    title: "Cinque specializzazioni, cinque modi di entrare.",
    lede: "Odontoiatria, cardiologia, ortopedia, dermatologia e psicologia. Ogni scheda ha un ambiente, un ritratto illustrativo e un testo proprio.",
    seo: "Le cinque aree della demo NEX: odontoiatria, cardiologia, ortopedia, dermatologia e psicologia.",
  },
  medici: {
    eyebrow: "L’équipe",
    title: "Professionisti al tuo fianco.",
    lede: "Cinque profili illustrativi, uno per area. I ritratti e i nomi appartengono alla demo: non attestano titoli, abilitazioni o un’attività clinica.",
    seo: "Équipe dimostrativa di NEX: cinque profili illustrativi, senza credenziali reali.",
    profileNote: "Profilo dimostrativo. Nessuna qualifica professionale è dichiarata.",
  },
  clinica: {
    eyebrow: "La struttura",
    title: "Un luogo pensato intorno alla persona.",
    lede: "Reception, sale e ambulatori raccontano l’identità di NEX. Non documentano una sede aperta al pubblico.",
    seo: "Ambienti dimostrativi di NEX: reception, attesa, corridoi e stanze di visita. Nessuna sede reale.",
    storyTitle: "Competenza clinica, attenzione alla persona.",
    story:
      "La proposta mette in fila accoglienza, visita e diagnostica, così che la persona sappia in quale area si trova. È un racconto di progetto, non la descrizione di un poliambulatorio in attività.",
    values: [
      { index: "01", title: "Percorsi leggibili", text: "Si capisce chi riceve e quale area segue la persona, senza un elenco infinito di servizi." },
      { index: "02", title: "Ambienti riservati", text: "Attesa e visita stanno in stanze diverse. Il corridoio non è una sala d’aspetto." },
      { index: "03", title: "Strumenti al loro posto", text: "La diagnostica entra nel percorso quando la visita la richiede, non come vetrina di macchine." },
    ],
  },
  diagnostica: {
    eyebrow: "Diagnostica",
    title: "Immagini e laboratorio, senza schede tecniche.",
    lede: "La demo mostra la sala di risonanza, il laboratorio e una stanza visite. Non pubblica modelli, potenze, accreditamenti o tempi di referto.",
    seo: "Diagnostica dimostrativa di NEX: risonanza magnetica e laboratorio, senza specifiche di apparecchio.",
    items: [
      {
        title: "Risonanza magnetica",
        text: "Una sala con tomografo e lettino. L’immagine presenta l’ambiente, non un elenco di distretti o di protocolli.",
        image: photos.mri,
      },
      {
        title: "Laboratorio",
        text: "Un bancone di supporto al percorso di valutazione. Non sono indicati pannelli di esami né un laboratorio esterno convenzionato.",
        image: photos.laboratory,
      },
      {
        title: "Stanza visite",
        text: "Il punto in cui la diagnostica torna alla persona: si commenta ciò che è stato chiesto e perché.",
        image: photos.examinationRoom,
      },
    ],
  },
  prevenzione: {
    eyebrow: "Prevenzione",
    title: "Controlli scelti con la persona, non pacchetti uguali.",
    lede: "Check-up, salute della donna e salute dell’uomo sono tre ingressi. Gli esami, in una pratica vera, si decidono in visita: qui restano descritti, non prescritti.",
    seo: "Prevenzione dimostrativa di NEX: check-up, salute della donna e salute dell’uomo.",
    philosophyTitle: "La prevenzione parte da una domanda, non da un listino.",
    philosophy:
      "Età, storia familiare, un disturbo già noto o semplice volontà di fare il punto: il motivo cambia il controllo. La demo non propone un panel fisso di analisi e non promette di intercettare una malattia.",
    paths: [
      {
        title: "Check-up completo",
        text: "Un inquadramento generale da costruire con il medico, a partire da ciò che la persona vuole chiarire. Non è un elenco chiuso di esami.",
        image: photos.checkup,
      },
      {
        title: "Prevenzione donna",
        text: "Uno spazio per le domande che riguardano la salute femminile nelle diverse età. Il contenuto non sostituisce uno screening istituzionale.",
        image: photos.women,
      },
      {
        title: "Prevenzione uomo",
        text: "Controlli pensati intorno alla salute maschile, da concordare. La pagina non indica età soglia né marcatori.",
        image: photos.men,
      },
    ],
  },
  contatti: {
    eyebrow: "Contatti",
    title: "Recapiti dimostrativi.",
    lede: "Telefono, email, orari e indirizzo sono segnaposto. Non mettono in comunicazione con una segreteria né con una struttura sanitaria.",
    seo: "Contatti dimostrativi di NEX: indirizzo, telefono ed email di esempio, senza una sede operativa.",
    directionsTitle: "Nessun percorso reale da calcolare.",
    directions:
      "L’indirizzo è inventato per la vetrina. Non apriamo una mappa e non tracciamo un itinerario verso un edificio che non esiste. Per un bisogno di salute usa un servizio sanitario vero.",
  },
  faq: {
    eyebrow: "Informazioni",
    title: "Domande frequenti.",
    lede: "Risposte secche su ciò che questa demo fa e, soprattutto, su ciò che non fa.",
    seo: "Domande frequenti sulla demo NEX: appuntamenti, visite, diagnostica, prevenzione e area paziente.",
  },
  area: {
    eyebrow: "Area paziente",
    title: "Uno spazio informativo, senza accesso.",
    lede: "Non c’è un login, non ci sono referti e non si caricano documenti. La pagina occupa il posto che un’area paziente avrebbe in un sito vero.",
    seo: "Area paziente dimostrativa di NEX: nessuna autenticazione e nessun documento clinico.",
    points: [
      { title: "Nessun account", text: "Non chiediamo password, codici o documenti di identità. Non crearne per provare la pagina." },
      { title: "Nessuna cartella", text: "Non esistono referti, ricette o storia clinica da consultare. Non c’è un archivio dietro questa schermata." },
      { title: "Nessun messaggio clinico", text: "Le richieste passano solo dal modulo simulato, che resta nel browser e non raggiunge un medico." },
    ],
  },
  prenota: {
    eyebrow: "Prenotazione",
    title: "Una richiesta simulata, non un appuntamento.",
    lede: "Il modulo controlla i campi e mostra un esito. Non prenota, non scrive a una segreteria e non conserva ciò che inserisci. Usa dati di esempio.",
    seo: "Modulo dimostrativo di prenotazione NEX. I dati restano nel browser e non vengono salvati.",
    asideTitle: "Prima di compilare",
    aside:
      "Non inserire nome, telefono, email o dettagli di salute veri. I campi servono a mostrare il flusso. Se ti serve un medico, rivolgiti a un servizio sanitario operativo.",
  },
  privacy: {
    eyebrow: "Informazioni",
    title: "Privacy.",
    lede: "Nota dimostrativa. Non è un’informativa ai sensi del Regolamento (UE) 2016/679 e non designa un titolare del trattamento.",
    seo: "Nota privacy dimostrativa del sito NEX. Nessun titolare del trattamento è indicato.",
  },
  cookie: {
    eyebrow: "Informazioni",
    title: "Cookie.",
    lede: "Nota dimostrativa sui cookie di questo prototipo. Non è una cookie policy operativa.",
    seo: "Nota cookie dimostrativa del sito NEX. Nessuno strumento di profilazione è integrato nel progetto.",
  },
  legal: {
    eyebrow: "Informazioni",
    title: "Note legali.",
    lede: "NEX Medical Institute è un progetto dimostrativo di presentazione. Non è un ente sanitario e non va usato come fonte clinica.",
    seo: "Note legali della demo NEX: contenuti fittizi, senza ente, partita IVA o sede legale.",
  },
  notFound: {
    title: "Pagina non trovata.",
    lede: "Questo indirizzo non corrisponde a una pagina della dimostrazione.",
  },
} as const;

export const faq = [
  {
    question: "Come funziona la richiesta di appuntamento?",
    answer:
      "Il modulo in Prenota controlla i campi nel browser e, se sono compilati, mostra una conferma. Non invia la richiesta e non la salva. Non va usato con dati veri.",
  },
  {
    question: "Cosa succede in una prima visita?",
    answer:
      "In un servizio reale il professionista ascolta il motivo della visita e concorda cosa serve. Qui la descrizione resta generale: la demo non simula una prestazione e non prepara un referto.",
  },
  {
    question: "Come scelgo lo specialista?",
    answer:
      "Ogni area ha una scheda e un profilo illustrativo. In un ambulatorio vero la scelta dipende dalla valutazione e dalla disponibilità, non dall’ordine dei ritratti in questa vetrina.",
  },
  {
    question: "Quali attività diagnostiche sono mostrate?",
    answer:
      "Solo gli ambienti della risonanza magnetica, del laboratorio e di una stanza visite. Non sono elencati esami, apparecchi, marche o tempi di risposta.",
  },
  {
    question: "I percorsi di prevenzione si possono prenotare?",
    answer:
      "No. Check-up, salute della donna e salute dell’uomo sono testi di esempio. Un controllo vero si definisce con un medico e, quando previsto, con i programmi di screening pubblici.",
  },
  {
    question: "I recapiti sono attivi?",
    answer:
      "No. Telefono, email, orari e l’indirizzo di Via Esempio sono segnaposto. Non raggiungono una segreteria e non identificano una sede.",
  },
  {
    question: "L’area paziente permette di entrare?",
    answer:
      "No. Non ci sono credenziali, referti o documenti. La pagina spiega solo che l’accesso non esiste. Non inserire codici fiscali o password.",
  },
  {
    question: "Il modulo conserva quello che scrivo?",
    answer:
      "No. Con JavaScript attivo l’invio si interrompe nel browser. Senza JavaScript la richiesta viene rifiutata e il contenuto non viene letto. In entrambi i casi non c’è un archivio.",
  },
] as const;

export const legal = {
  privacy: [
    {
      title: "Nessun invio, nessun archivio",
      paragraphs: [
        "I moduli di prenotazione e di contatto sono una simulazione. Con gli script attivi i dati non lasciano il browser. Senza script, il server rifiuta la richiesta e non legge il corpo del messaggio. Non esiste una base di dati di questo progetto.",
        "Non inserire dati personali veri, né informazioni sulla salute. Un campo compilato per prova va considerato visibile a chi usa lo stesso computer, finché la pagina resta aperta.",
      ],
    },
    {
      title: "Titolare non designato",
      paragraphs: [
        "Questa demo non indica un titolare del trattamento, un responsabile, una partita IVA o un indirizzo di esercizio dei diritti. Non va usato l’indirizzo di fantasia in pagina Contatti per richieste di accesso, cancellazione o opposizione.",
        "Prima di un uso reale, chi pubblicherà il sito dovrà scrivere un’informativa propria: finalità, basi giuridiche, tempi, fornitori e diritti delle persone. Questo testo non la sostituisce e non è un parere legale.",
      ],
    },
  ],
  cookie: [
    {
      title: "Cosa non è installato",
      paragraphs: [
        "Il progetto non integra strumenti di misurazione, pubblicità o profilazione, e non mostra un banner di consenso perché non imposta cookie di quel tipo dal codice del sito.",
        "L’hosting può usare cookie tecnici di sessione o di sicurezza propri della piattaforma. Non sono letti da NEX per riconoscere una persona. Prima di un uso operativo va verificato l’elenco effettivo, compreso ciò che aggiungono eventuali script di terze parti.",
      ],
    },
  ],
  notes: [
    {
      title: "Un istituto che non esiste",
      paragraphs: [
        "NEX Medical Institute non è, in questa demo, una società, un ente o una struttura autorizzata. Non sono indicati ragione sociale, partita IVA, codice fiscale, sede legale, direttore sanitario o polizza.",
        "Nomi e ritratti dell’équipe sono inventati per la presentazione. I titoli «Dott.» e «Dott.ssa» sono forme di indirizzo del racconto, non attestati di laurea o di iscrizione a un ordine.",
      ],
    },
    {
      title: "I contenuti non sono un parere",
      paragraphs: [
        "I testi su visite, prevenzione e diagnostica hanno scopo editoriale. Non descrivono prestazioni erogabili e non vanno usati per decidere un esame o un trattamento. Per un problema di salute rivolgiti a un servizio sanitario operativo.",
        site.demoLong,
      ],
    },
    {
      title: "Canali social",
      paragraphs: [
        "Le icone di Instagram, LinkedIn e YouTube nel piè di pagina non aprono profili. Sono segni grafici. Non esiste un account ufficiale da seguire, né un canale su cui scrivere.",
      ],
    },
  ],
} as const;

export const social = [
  { label: "Instagram, icona dimostrativa senza profilo", href: "/note-legali#canali" },
  { label: "LinkedIn, icona dimostrativa senza profilo", href: "/note-legali#canali" },
  { label: "YouTube, icona dimostrativa senza profilo", href: "/note-legali#canali" },
] as const;

export const forms = {
  action: "/modulo-dimostrativo",
  blocked:
    "Il browser ha tentato un invio senza JavaScript. La demo non ha letto né conservato i dati. Ricarica la pagina con gli script attivi per vedere la simulazione.",
  summary: "Alcuni campi vanno corretti prima di proseguire.",
  consentLabel: "Ho letto l’informativa dimostrativa e acconsento a questa simulazione, sapendo che nessun dato verrà inviato.",
  booking: {
    kicker: "Modulo dimostrativo",
    title: "Come potremmo ricontattarti.",
    lede: "Compila con dati di esempio. Il controllo avviene nel browser.",
    submit: "Invia la richiesta dimostrativa",
    successTitle: "Simulazione conclusa.",
    success:
      "Non è stata inviata alcuna richiesta e nessun dato è stato salvato. Per un bisogno di salute rivolgiti a un servizio sanitario vero.",
  },
  contact: {
    kicker: "Scrivici",
    title: "Un messaggio che non parte.",
    lede: "Il modulo mostra la conferma e si ferma qui. Non usare dati reali e non scrivere informazioni sanitarie.",
    submit: "Simula l’invio",
    successTitle: "Simulazione del contatto conclusa.",
    success: "Nessun messaggio è stato trasmesso o archiviato. I recapiti in pagina non sono attivi.",
  },
  labels: {
    givenName: "Nome",
    familyName: "Cognome",
    fullName: "Nome",
    email: "Email",
    tel: "Telefono",
    specialty: "Specializzazione",
    contact: "Metodo di contatto preferito",
    message: "Messaggio",
    topic: "Argomento",
    select: "Seleziona",
    optional: "Facoltativo. Non inserire informazioni sanitarie.",
    requiredMessage: "Breve, senza dati sanitari.",
  },
  errors: {
    "given-name": "Inserisci il nome.",
    "family-name": "Inserisci il cognome.",
    name: "Inserisci il nome.",
    email: "Inserisci un indirizzo email valido.",
    tel: "Inserisci un telefono valido, anche con prefisso.",
    specializzazione: "Seleziona un’area.",
    contatto: "Indica come preferisci essere ricontattato.",
    argomento: "Seleziona un argomento.",
    message: "Il testo supera i 400 caratteri.",
    messaggio: "Scrivi un messaggio breve, senza dati sanitari.",
    privacy: "Per proseguire serve il consenso alla simulazione.",
  },
  contactMethods: [
    { value: "email", label: "Email" },
    { value: "telefono", label: "Telefono" },
  ],
  topics: [
    { value: "generali", label: "Informazioni generali" },
    { value: "specializzazioni", label: "Specializzazioni" },
    { value: "prevenzione", label: "Prevenzione" },
    { value: "diagnostica", label: "Diagnostica" },
    { value: "altro", label: "Altro" },
  ],
} as const;

export const publicPaths = [
  "/",
  "/specializzazioni",
  ...specialtySlugs.map((slug) => `/specializzazioni/${slug}`),
  "/medici",
  "/prenota",
  "/la-clinica",
  "/diagnostica",
  "/prevenzione",
  "/contatti",
  "/faq",
  "/area-paziente",
  "/privacy",
  "/cookie",
  "/note-legali",
] as const;

export const clinicalDisclaimer = disclaimer;

export const defaultOg = photos.reception;

export function crumb(...items: { href?: string; label: string }[]) {
  return [{ href: "/", label: ui.home }, ...items];
}
