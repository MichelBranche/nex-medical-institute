import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, HeartPulse, Layers3, MapPin, Menu, Stethoscope, UsersRound } from "lucide-react";

const departments = [
  { title: "Odontoiatria", text: "Salute orale, estetica e riabilitazione dentale.", image: "/images/02-specializzazioni/01-odontoiatria/dental-anatomy.webp", icon: "tooth" },
  { title: "Cardiologia", text: "Prevenzione, diagnosi e cura delle patologie cardiovascolari.", image: "/images/02-specializzazioni/02-cardiologia/heart-anatomy.webp", icon: "heart" },
  { title: "Ortopedia", text: "Cura e riabilitazione dell’apparato muscolo-scheletrico.", image: "/images/02-specializzazioni/03-ortopedia/spine-anatomy.webp", icon: "spine" },
  { title: "Dermatologia", text: "Salute della pelle, diagnosi e trattamenti specialistici.", image: "/images/02-specializzazioni/04-dermatologia/skin-texture.webp", icon: "skin" },
  { title: "Psicologia", text: "Ascolto e percorsi dedicati al benessere psicologico.", image: "/images/02-specializzazioni/05-psicologia/psychology-care.webp", icon: "mind" }
];
const doctors = [
  ["Dott. Marco Rinaldi", "Cardiologia", "/images/05-equipe-medica/01-cardiologia/marco-rinaldi.webp"],
  ["Dott.ssa Elena Moretti", "Odontoiatria", "/images/05-equipe-medica/02-odontoiatria/elena-moretti.webp"],
  ["Dott. Paolo Conti", "Ortopedia", "/images/05-equipe-medica/03-ortopedia/paolo-conti.webp"],
  ["Dott.ssa Giulia Serra", "Dermatologia", "/images/05-equipe-medica/04-dermatologia/giulia-serra.webp"]
];

function Eyebrow({ children }: { children: React.ReactNode }) { return <span className="eyebrow">{children}</span>; }
function Button({ children, href = "/prenota", secondary = false }: { children: React.ReactNode; href?: string; secondary?: boolean }) {
  return <Link className={secondary ? "button button-secondary" : "button"} href={href}>{children}<ArrowUpRight size={17} /></Link>;
}

export default function Home() {
  return <main>
    <header className="site-header">
      <Link href="/" className="wordmark" aria-label="NEX Medical Institute home"><strong>NEX</strong><span>MEDICAL<br/>INSTITUTE</span></Link>
      <nav className="desktop-nav" aria-label="Navigazione principale">
        <Link href="/specializzazioni">Specializzazioni</Link><Link href="/medici">Équipe</Link><Link href="/clinica">La struttura</Link><Link href="/diagnostica">Diagnostica</Link><Link href="/prevenzione">Prevenzione</Link><Link href="/contatti">Contatti</Link>
      </nav>
      <Button>Prenota una visita</Button>
      <button className="mobile-menu" aria-label="Apri il menu"><Menu /></button>
    </header>

    <section className="hero">
      <div className="hero-copy">
        <Eyebrow>Clinica polispecialistica</Eyebrow>
        <h1>Salute, prevenzione<br/>e benessere,<br/>in un unico centro.</h1>
        <p>Un centro medico polispecialistico che unisce competenze, tecnologie avanzate e un approccio personalizzato alla cura della persona.</p>
        <div className="hero-actions"><Button>Prenota una visita</Button><Button href="/clinica" secondary>Scopri la struttura</Button></div>
      </div>
      <div className="hero-image">
        <Image src="/images/01-ambienti/01-reception/reception-main.webp" alt="Reception di NEX Medical Institute" fill priority sizes="(max-width: 800px) 100vw, 58vw" />
      </div>
    </section>

    <section className="proof-strip" aria-label="I nostri punti di forza">
      <div><Stethoscope/><p><strong>Oltre 20</strong><span>specializzazioni</span></p></div>
      <div><Layers3/><p><strong>Diagnostica</strong><span>avanzata</span></p></div>
      <div><UsersRound/><p><strong>Équipe</strong><span>multidisciplinare</span></p></div>
      <div><CalendarDays/><p><strong>Tempi di attesa</strong><span>ridotti</span></p></div>
    </section>

    <section className="section departments">
      <div className="section-heading"><div><Eyebrow>Le nostre specializzazioni</Eyebrow><h2>Cure specialistiche per ogni esigenza</h2></div><Button href="/specializzazioni" secondary>Tutte le specializzazioni</Button></div>
      <div className="department-grid">{departments.map((item, i) => <Link className="department-card" href={`/specializzazioni/${["odontoiatria","cardiologia","ortopedia","dermatologia","psicologia"][i]}`} key={item.title}>
        <Image src={item.image} alt="" fill sizes="(max-width: 700px) 80vw, 25vw" />
        <span className="card-shade"/><span className="department-content"><span className="department-number">0{i+1}</span><strong>{item.title}</strong><small>{item.text}</small></span><span className="round-arrow"><ArrowUpRight size={18}/></span>
      </Link>)}</div>
    </section>

    <section className="approach section">
      <div className="approach-photo"><Image src="/images/05-equipe-medica/01-cardiologia/marco-rinaldi.webp" alt="Un professionista dell'équipe NEX" fill sizes="(max-width: 800px) 100vw, 38vw"/></div>
      <div className="approach-copy"><Eyebrow>Il nostro approccio</Eyebrow><h2>Una visione integrata<br/>della salute</h2><p>Mettiamo la persona al centro, con percorsi di cura coordinati, tecnologie di ultima generazione e un’équipe di specialisti che lavora in sinergia.</p><Button href="/clinica">Scopri il nostro approccio</Button></div>
      <ul className="approach-list"><li>Percorsi personalizzati</li><li>Continuità di cura</li><li>Tecnologie d’avanguardia</li><li>Équipe coordinata</li></ul>
    </section>

    <section className="prevention section">
      <div className="prevention-intro"><Eyebrow>Prevenzione e check-up</Eyebrow><h2>Percorsi dedicati<br/>al tuo benessere</h2><p>Programmi di prevenzione e check-up personalizzati per monitorare la tua salute e intervenire in modo tempestivo.</p><Button href="/prevenzione">Scopri i percorsi</Button></div>
      <div className="prevention-cards">
        {[["Check-up completo","Un quadro completo del tuo stato di salute.","/images/03-prevenzione/01-check-up/complete-checkup.webp"],["Prevenzione donna","Percorsi mirati per la salute femminile.","/images/03-prevenzione/02-prevenzione-donna/women-health.webp"],["Prevenzione uomo","Controlli dedicati alla salute maschile.","/images/03-prevenzione/03-prevenzione-uomo/men-health.webp"]].map(([title, text, image])=><Link className="prevention-card" href="/prevenzione" key={title}><Image src={image} alt="" fill sizes="30vw"/><span><strong>{title}</strong><small>{text}</small></span><i><ArrowUpRight size={17}/></i></Link>)}
      </div>
    </section>

    <section className="diagnostic-banner">
      <Image src="/images/04-diagnostica/01-diagnostica-avanzata/mri-scanner.webp" alt="Tecnologia di risonanza magnetica" fill sizes="100vw"/>
      <div><Eyebrow>Tecnologia e diagnostica</Eyebrow><h2>Diagnostica avanzata,<br/>risultati affidabili</h2><p>Strumentazioni di ultima generazione e protocolli aggiornati per diagnosi rapide, precise e sicure.</p><Button href="/diagnostica" secondary>Scopri la diagnostica</Button></div>
    </section>

    <section className="section team">
      <div className="section-heading"><div><Eyebrow>Il nostro team</Eyebrow><h2>Professionisti al tuo fianco</h2></div><Button href="/medici" secondary>Conosci tutto il team</Button></div>
      <div className="team-grid">{doctors.map(([name, specialty, image])=><Link href="/medici" className="doctor-card" key={name}><div className="doctor-photo"><Image src={image} alt={name} fill sizes="25vw"/></div><div className="doctor-info"><strong>{name}</strong><span>{specialty}</span><ArrowUpRight size={17}/></div></Link>)}</div>
    </section>

    <section className="booking-cta">
      <div><Eyebrow>Prenota una visita</Eyebrow><h2>Inizia il tuo percorso<br/>di salute con NEX.</h2></div><div className="booking-copy"><p>Seleziona la specializzazione, scegli il professionista e prenota il tuo appuntamento online.</p><Button>Prenota una visita</Button></div>
    </section>

    <footer className="footer">
      <div className="footer-top"><div className="footer-brand"><Link href="/" className="footer-wordmark"><strong>NEX</strong><span>MEDICAL<br/>INSTITUTE</span></Link><p>Centro medico polispecialistico<br/>dedicato alla salute, alla prevenzione<br/>e al benessere della persona.</p><div className="socials"><a href="#" aria-label="Instagram">ig</a><a href="#" aria-label="LinkedIn">in</a><a href="#" aria-label="YouTube">▶</a></div></div>
      <div className="footer-col"><strong>Navigazione</strong><Link href="/specializzazioni">Specializzazioni</Link><Link href="/medici">Équipe</Link><Link href="/clinica">La struttura</Link><Link href="/diagnostica">Diagnostica</Link><Link href="/prevenzione">Prevenzione</Link></div>
      <div className="footer-col"><strong>Informazioni</strong><Link href="/contatti">Contatti</Link><Link href="/contatti">Orari e sedi</Link><Link href="/faq">Domande frequenti</Link><Link href="/area-paziente">Area paziente</Link></div>
      <div className="footer-col footer-contact"><strong>Contatti</strong><span><MapPin/>Via Giovanni Battista Pirelli 24<br/>20124 Milano (MI)</span><a href="tel:+390212345678">+39 02 1234 5678</a><a href="mailto:info@nexmedical.it">info@nexmedical.it</a></div></div>
      <div className="footer-bottom"><span>© 2026 NEX Medical Institute. Tutti i diritti riservati.</span><div><Link href="/privacy">Privacy</Link><Link href="/cookie">Cookie</Link><Link href="/note-legali">Note legali</Link></div></div>
    </footer>
  </main>;
}