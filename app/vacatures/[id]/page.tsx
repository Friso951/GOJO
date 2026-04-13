import { getSupabase } from "@/lib/supabase";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export const dynamic = "force-dynamic";

export default async function JobDetail({ params }: { params: { id: string } }) {
  const { data: job, error } = (await getSupabase()
    .from("jobs")
    .select("*")
    .eq("id", params.id)
    .single()) as any;

  if (error || !job) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background py-16 px-4 flex flex-col items-center">
      <div className="w-full max-w-3xl">
        <Link href="/vacatures" className="font-body text-gojo-gold hover:underline mb-4 inline-block">&larr; Terug</Link>
        <div className="bg-white p-8 rounded shadow border border-stone-200 relative">
          <Image src="/logo-v2.png" alt="Logo" width={50} height={50} className="absolute right-8 top-8 opacity-20" />
          <h1 className="font-heading text-3xl text-gojo-red font-bold mb-4 pr-16">{job.title}</h1>
          
          <h2 className="font-heading text-xl font-bold mt-6 mb-2">Functieomschrijving</h2>
          <p className="font-body text-gojo-text whitespace-pre-wrap">{job.description}</p>
          
          <h2 className="font-heading text-xl font-bold mt-6 mb-2">Vereisten</h2>
          <p className="font-body text-gojo-text whitespace-pre-wrap mb-10">{job.requirements}</p>

          <div className="border-t pt-8">
            <h2 className="font-heading text-2xl font-bold mb-6">Solliciteren</h2>
            <form className="space-y-4 font-body">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gojo-text mb-1">Naam</label>
                  <input name="name" type="text" className="w-full border p-2 rounded" required />
                </div>
                <div>
                   <label className="block text-gojo-text mb-1">E-mail</label>
                   <input name="email" type="email" className="w-full border p-2 rounded" required />
                </div>
                <div className="md:col-span-2">
                   <label className="block text-gojo-text mb-1">Telefoonnummer</label>
                   <input name="phone" type="tel" className="w-full border p-2 rounded" required />
                </div>
              </div>
              <div>
                <label className="block text-gojo-text mb-1">Motivatie</label>
                <textarea name="motivation" rows={4} className="w-full border p-2 rounded" required></textarea>
              </div>
              <div>
                <label className="block text-gojo-text mb-1">CV Upload / Link</label>
                <input name="cv_url" type="url" placeholder="https://..." className="w-full border p-2 rounded" />
              </div>
              <button type="submit" className="bg-gojo-red text-white px-6 py-2 rounded hover:bg-gojo-gold transition">
                Verstuur Sollicitatie
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
