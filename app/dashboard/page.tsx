import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import DashboardClient from "@/components/dashboard-client";
import type { Quote } from "@/lib/types";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data } = await supabase.from("quotes").select("*").order("created_at", { ascending: false });
  return <DashboardClient initialQuotes={(data ?? []) as Quote[]} userEmail={user.email ?? ""} />;
}
