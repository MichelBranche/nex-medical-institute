import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
const items=[
["Odontoiatria","Salute orale, prevenzione e riabilitazione dentale.","odontoiatria","/images/02-specializzazioni/01-odontoiatria/dental-anatomy.webp"],
["Cardiologia","Prevenzione, diagnosi e cura cardiovascolare.","cardiologia","/images/02-specializzazioni/02-cardiologia/heart-anatomy.webp"],
["Ortopedia","Diagnosi e trattamento dell’apparato muscolo-scheletrico.","ortopedia","/images/02-specializzazioni/03-ortopedia/spine-anatomy.webp"],
["Dermatologia","Salute e cura della pelle in ogni fase della vita.","dermatologia","/images/02-specializzazioni/04-dermatologia/skin-texture.webp"],
["Psicologia","Ascolto e percorsi per il benessere psicologico.","psicologia","/images/02-specializzazioni/05-psicologia/psychology-care.webp"]
];
export default function Page(){return <main className="inner-page"><Link href="/" className="back-link">← NEX Medical Institute</Link><span className="eyebrow">Aree mediche</span><h1>Le nostre<br/>specializzazioni.</h1><p className="lead">Competenze diverse, una visione condivisa della salute.</p><div className="inner-grid">{items.map(([name,desc,slug,img])=><Link className="inner-card" href={`/specializzazioni/${slug}`} key={slug}><div className="inner-image"><Image src={img} alt="" fill sizes="(max-width:700px) 90vw, 40vw"/></div><h2>{name}<ArrowUpRight size={20}/></h2><p>{desc}</p></Link>)}</div></main>}