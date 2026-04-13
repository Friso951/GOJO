import { getSupabase } from "@/lib/supabase";
import Link from "next/link";
import Image from "next/image";

export const dynamic = "force-dynamic";

export default async function Vacatures() {
  const { data: jobs, error } = (await getSupabase()
    .from("jobs")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false })) as any;

  return (
    <main className="min-h-screen bg-background py-16 px-4 flex flex-col items-center">
      <div className="w-full max-w-4xl">
        <h1 className="font-heading text-4xl text-gojo-red font-bold mb-8 text-center flex items-center justify-center gap-4">
          <Image src="/logo-v2.png" alt="Logo" width={40} height={40} className="object-contain" />
          Vacatures
        </h1>
        
        {error ? (
          <p className="text-red-500 font-body text-center">Fout bij het laden van vacatures</p>
        ) : jobs && jobs.length > 0 ? (
          <div className="space-y-4">
            {jobs.map((job: any) => (
              <div key={job.id} className="bg-white border border-stone-200 p-6 rounded shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h3 className="font-heading text-2xl font-bold text-gojo-red mb-1">{job.title}</h3>
                  <p className="font-body text-gojo-text line-clamp-2 max-w-lg">{job.description}</p>
                </div>
                <Link href={`/vacatures/${job.id}`}>
                  <button className="whitespace-nowrap px-6 py-2 bg-gojo-gold text-white rounded font-body font-bold hover:bg-gojo-red transition">
                    Bekijk
                  </button>
                </Link>
              </div>
            ))}
          </div>
        ) : (
           <div className="text-center text-gojo-text p-10 border bg-white rounded shadow-sm">
             Er zijn momenteel geen vacatures.
           </div>
        )}
      </div>
    </main>
  );
}
