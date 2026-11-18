"use client";

import Link from "next/link";
import { FileText, LoaderCircle } from "lucide-react";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [error, setError] = useState(""); const [message, setMessage] = useState(""); const [loading, setLoading] = useState(false);
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setMessage(""); setLoading(true);
    const supabase = createClient();
    const result = mode === "login" ? await supabase.auth.signInWithPassword({ email, password }) : await supabase.auth.signUp({ email, password });
    setLoading(false);
    if (result.error) { setError(result.error.message); return; }
    if (mode === "signup" && !result.data.session) { setMessage("Compte créé. Vérifiez votre e-mail pour confirmer votre inscription."); return; }
    router.push("/dashboard"); router.refresh();
  }
  return <main className="grid min-h-screen lg:grid-cols-2"><section className="hidden bg-slate-950 p-12 text-white lg:flex lg:flex-col"><Link href="/" className="flex items-center gap-2 font-semibold"><span className="grid h-8 w-8 place-items-center rounded-lg bg-indigo-500"><FileText size={17}/></span>DevisExpress</Link><div className="my-auto max-w-md"><p className="text-4xl font-semibold tracking-tight">Vos meilleures missions méritent des devis impeccables.</p><p className="mt-5 leading-7 text-slate-400">Rejoignez les indépendants qui consacrent moins de temps à l’administratif.</p></div></section><section className="flex items-center justify-center p-6"><div className="w-full max-w-sm"><Link href="/" className="mb-12 flex items-center gap-2 font-semibold lg:hidden"><span className="grid h-8 w-8 place-items-center rounded-lg bg-indigo-600 text-white"><FileText size={17}/></span>DevisExpress</Link><p className="text-sm font-medium text-indigo-600">{mode === "login" ? "Bon retour" : "Bienvenue"}</p><h1 className="mt-2 text-3xl font-semibold tracking-tight">{mode === "login" ? "Connectez-vous à votre espace" : "Créez votre espace"}</h1><form onSubmit={handleSubmit} className="mt-8 space-y-5"><Field label="E-mail" type="email" value={email} onChange={setEmail}/><Field label="Mot de passe" type="password" value={password} onChange={setPassword}/>{error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}{message && <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">{message}</p>}<button disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white disabled:opacity-60">{loading && <LoaderCircle size={16} className="animate-spin"/>}{mode === "login" ? "Se connecter" : "Créer mon compte"}</button></form><p className="mt-6 text-center text-sm text-slate-600">{mode === "login" ? "Pas encore de compte ?" : "Vous avez déjà un compte ?"} <button onClick={() => { setMode(mode === "login" ? "signup" : "login"); setError(""); setMessage(""); }} className="font-semibold text-indigo-600">{mode === "login" ? "S'inscrire" : "Se connecter"}</button></p></div></section></main>;
}

function Field({ label, type, value, onChange }: { label: string; type: string; value: string; onChange: (value: string) => void }) { return <label className="block text-sm font-medium text-slate-700">{label}<input required minLength={type === "password" ? 6 : undefined} type={type} value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 w-full rounded-lg border bg-white px-3 py-2.5 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"/></label>; }
