import Link from "next/link";
import { ArrowRight, Check, FileText, ShieldCheck, Sparkles, Zap } from "lucide-react";

const benefits = [
  [Zap, "Créez en quelques secondes", "Un devis professionnel, de la prestation au total TTC, sans tableur."],
  [FileText, "Pilotez sans friction", "Suivez chaque devis, de son brouillon jusqu'au règlement."],
  [ShieldCheck, "Vos données restent privées", "Chaque espace est sécurisé et strictement isolé par utilisateur."],
];

export default function Home() {
  return (
    <main className="overflow-hidden">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight"><span className="grid h-8 w-8 place-items-center rounded-lg bg-indigo-600 text-white"><FileText size={17}/></span>DevisExpress</Link>
        <div className="flex items-center gap-3"><Link href="#tarifs" className="hidden text-sm text-slate-600 sm:block">Tarifs</Link><Link href="/login" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700">Se connecter</Link></div>
      </nav>
      <section className="relative mx-auto max-w-6xl px-6 pb-24 pt-16 text-center sm:pt-24">
        <div className="absolute inset-x-0 top-0 -z-10 h-[620px] bg-grid bg-[size:40px_40px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700"><Sparkles size={14}/> Le devis, réinventé pour les indépendants</div>
        <h1 className="mx-auto max-w-4xl text-5xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-7xl">Vos devis. <span className="text-indigo-600">Enfin simples.</span></h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">Créez des propositions impeccables, suivez vos encaissements et gardez le cap sur votre activité — sans la lourdeur administrative.</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row"><Link href="/login" className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-indigo-500">Créer mon premier devis <ArrowRight size={16}/></Link><a href="#tarifs" className="rounded-xl border bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">Voir les tarifs</a></div>
        <div className="mx-auto mt-16 max-w-4xl rounded-2xl border border-slate-200 bg-white p-3 text-left shadow-2xl shadow-slate-300/40">
          <div className="rounded-xl bg-slate-950 p-5 sm:p-7"><div className="flex items-center justify-between border-b border-slate-800 pb-5"><div><p className="text-sm text-slate-400">Bonjour, Alex</p><p className="mt-1 text-xl font-semibold text-white">Votre activité en un regard.</p></div><span className="rounded-lg bg-indigo-500 px-3 py-2 text-xs font-semibold text-white">+ Nouveau devis</span></div><div className="mt-6 grid gap-3 sm:grid-cols-3">{[["12 480 €","Chiffre d'affaires TTC"],["2 640 €","En attente"],["18","Devis validés"]].map(([value,label]) => <div key={label} className="rounded-lg border border-slate-800 bg-slate-900 p-4"><p className="text-xl font-semibold text-white">{value}</p><p className="mt-1 text-xs text-slate-400">{label}</p></div>)}</div></div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-20"><div className="grid gap-10 md:grid-cols-3">{benefits.map(([Icon,title,text]) => { const BenefitIcon = Icon as typeof Zap; return <article key={title as string}><span className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-indigo-100 text-indigo-600"><BenefitIcon size={21}/></span><h2 className="text-lg font-semibold">{title as string}</h2><p className="mt-2 leading-7 text-slate-600">{text as string}</p></article>; })}</div></section>
      <section id="tarifs" className="bg-slate-950 px-6 py-24 text-white"><div className="mx-auto max-w-6xl"><div className="text-center"><p className="font-medium text-indigo-300">Une tarification limpide</p><h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Concentrez-vous sur votre métier.</h2></div><div className="mx-auto mt-12 grid max-w-3xl gap-5 md:grid-cols-2"><Price name="Gratuit" price="0 €" detail="Pour lancer votre activité sereinement." features={["5 devis par mois", "Calcul automatique de TVA", "Aperçu prêt à imprimer"]}/><Price highlighted name="Pro" price="19 €" detail="Pour les freelances qui accélèrent." features={["Devis illimités", "Suivi des statuts", "Aperçus professionnels", "Support prioritaire"]}/></div></div></section>
      <footer className="mx-auto max-w-6xl px-6 py-8 text-sm text-slate-500">© {new Date().getFullYear()} DevisExpress. Pensé pour les indépendants.</footer>
    </main>
  );
}

function Price({ name, price, detail, features, highlighted = false }: { name: string; price: string; detail: string; features: string[]; highlighted?: boolean }) {
  return <article className={`rounded-2xl p-7 ${highlighted ? "bg-indigo-600 shadow-glow" : "border border-slate-700 bg-slate-900"}`}><h3 className="font-semibold">{name}</h3><p className="mt-4 text-4xl font-semibold">{price}<span className="text-sm font-normal text-slate-300"> / mois</span></p><p className="mt-3 min-h-12 text-sm leading-6 text-slate-300">{detail}</p><Link href="/login" className={`mt-6 block rounded-lg px-4 py-2.5 text-center text-sm font-semibold ${highlighted ? "bg-white text-indigo-700" : "bg-slate-700 text-white"}`}>Commencer</Link><ul className="mt-6 space-y-3 text-sm text-slate-200">{features.map((feature) => <li className="flex gap-2" key={feature}><Check size={16} className="shrink-0 text-indigo-300"/>{feature}</li>)}</ul></article>;
}
