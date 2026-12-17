import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PageFrame } from "@/components/site-shell";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Specializzazioni", description: "Esplora le cinque aree specialistiche del progetto dimostrativo NEX Medical Institute.", alternates: { canonical: "/specializzazioni" } };
const items=[
["Odontoiatria","Salute orale, prevenzione e riabilitazione dentale.","odontoiatria","/images/02-specializzazioni/01-odontoiatria/dental-anatomy.webp"],
["Cardiologia","Prevenzione, diagnosi e cura cardiovascolare.","cardiologia","/images/02-specializzazioni/02-cardiologia/heart-anatomy.webp"],
["Ortopedia","Diagnosi e trattamento dell’apparato muscolo-scheletrico.","ortopedia","/images/02-specializzazioni/03-ortopedia/spine-anatomy.webp"],
["Dermatologia","Salute e cura della pelle in ogni fase della vita.","dermatologia","/images/02-specializzazioni/04-dermatologia/skin-texture.webp"],
["Psicologia","Ascolto e percorsi per il benessere psicologico.","psicologia","/images/02-specializzazioni/05-psicologia/psychology-care.webp"]
];
export default function Page(){return <PageFrame eyebrow="Aree mediche" title={<>Le nostre<br/>specializzazioni.</>} lead="Competenze diverse, una visione condivisa della salute. Esplora le aree cliniche e i professionisti di riferimento."><div className="inner-grid">{items.map(([name,desc,slug,img],i)=><Link className="inner-card" href={`/specializzazioni/${slug}`} key={slug}><div className="inner-image"><Image src={img} alt={`Immagine dedicata a ${name}`} fill sizes="(max-width:700px) 90vw, 40vw"/></div><div className="inner-card-copy"><span className="eyebrow">Area 0{i+1}</span><h2>{name}<ArrowUpRight size={20}/></h2><p>{desc}</p><span className="text-link">Scopri l’area <ArrowUpRight size={16}/></span></div></Link>)}</div></PageFrame>}
