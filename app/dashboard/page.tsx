import { cookies } from "next/headers";
import { getSupabase } from "@/lib/supabase";
import { loginDashboard, logoutDashboard } from "./actions";
import Image from "next/image";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const authCookie = cookies().get("gojo_auth")?.value;
  const isAuthenticated = authCookie === process.env.DASHBOARD_PASSWORD;

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none flex justify-center items-center">
           <Image src="/logo.png" alt="" width={800} height={800} className="object-contain transform rotate-12" priority/>
        </div>
        
        <form action={loginDashboard} className="bg-gojo-offwhite p-10 rounded-2xl border-t-8 border-gojo-gold shadow-2xl max-w-md w-full relative z-10 block">
          <Image src="/logo.png" alt="Logo" width={60} height={60} className="mx-auto mb-4" />
          <h1 className="font-heading text-4xl text-gojo-red font-bold mb-6 text-center">Beheerders Dashboard</h1>
          <div className="mb-6">
             <label className="block font-body font-semibold text-gojo-text mb-2">Wachtwoord</label>
             <input name="password" type="password" required className="w-full border-2 p-3 rounded-lg font-body focus:border-gojo-gold outline-none" />
          </div>
          <button type="submit" className="w-full bg-gojo-red text-white py-4 rounded-full font-body font-bold text-lg hover:bg-gojo-gold transition shadow-md">
            Inloggen
          </button>
        </form>
      </main>
    );
  }

  // Fetch dashboard data
  const { data: reservations } = (await getSupabase().from("reservations").select("*").order("created_at", { ascending: false })) as any;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { data: jobs } = (await getSupabase().from("jobs").select("*").order("created_at", { ascending: false })) as any;
  const { data: applications } = (await getSupabase().from("applications").select(`*, jobs ( title )`).order("created_at", { ascending: false })) as any;

  return (
    <main className="min-h-screen bg-stone-50 py-10 px-4 md:px-10 relative">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div className="flex items-center gap-4">
             <div className="bg-white p-2 rounded-lg shadow-sm">
                <Image src="/logo.png" alt="Logo" width={50} height={50} />
             </div>
             <h1 className="font-heading text-5xl text-gojo-red font-bold">Beheerders Dashboard</h1>
          </div>
          <form action={logoutDashboard}><button type="submit" className="px-6 py-2 border-2 border-stone-300 rounded-full font-body font-semibold text-stone-600 hover:bg-stone-200 transition">Uitloggen</button></form>
        </div>

        <div className="space-y-12">
          {/* Reservations Secion */}
          <section className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100">
            <h2 className="font-heading text-3xl font-bold mb-6 text-gojo-gold">Recente Reserveringen</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-stone-50 font-body text-sm font-semibold text-stone-600">
                    <th className="p-4 border-b">Naam</th>
                    <th className="p-4 border-b">Contact</th>
                    <th className="p-4 border-b">Datum / Tijd</th>
                    <th className="p-4 border-b">Aantal</th>
                    <th className="p-4 border-b">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {reservations?.map((res: any) => (
                    <tr key={res.id} className="border-b font-body text-sm hover:bg-stone-50 transition">
                      <td className="p-4 font-semibold">{res.name}</td>
                      <td className="p-4">{res.email}<br/><span className="text-stone-500">{res.phone}</span></td>
                      <td className="p-4 font-bold text-gojo-red">{res.date} <br/> <span className="text-stone-500 font-normal">{res.time}</span></td>
                      <td className="p-4">{res.guests}</td>
                      <td className="p-4 uppercase text-xs font-bold tracking-wider">{res.status}</td>
                    </tr>
                  ))}
                  {reservations?.length === 0 && <tr><td colSpan={5} className="p-6 text-center text-stone-400">Er zijn nog geen reserveringen.</td></tr>}
                </tbody>
              </table>
            </div>
          </section>

          {/* Applications Secion */}
          <section className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100">
            <h2 className="font-heading text-3xl font-bold mb-6 text-gojo-gold">Binnengekomen Sollicitaties</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-stone-50 font-body text-sm font-semibold text-stone-600">
                    <th className="p-4 border-b">Sollicitant</th>
                    <th className="p-4 border-b">Vacature</th>
                    <th className="p-4 border-b">Motivatie / CV</th>
                  </tr>
                </thead>
                <tbody>
                  {applications?.map((app: any) => (
                    <tr key={app.id} className="border-b font-body text-sm hover:bg-stone-50 transition">
                      <td className="p-4 font-semibold">{app.name}<br/><span className="font-normal text-stone-500">{app.email}</span></td>
                      <td className="p-4">{app.jobs?.title}</td>
                      <td className="p-4">
                        <p className="line-clamp-2 max-w-sm mb-2 italic">"{app.motivation}"</p>
                        {app.cv_url && <a href={app.cv_url} target="_blank" className="text-blue-600 font-bold hover:underline">Bekijk CV &rarr;</a>}
                      </td>
                    </tr>
                  ))}
                   {applications?.length === 0 && <tr><td colSpan={3} className="p-6 text-center text-stone-400">Er zijn geen open sollicitaties gevonden.</td></tr>}
                </tbody>
              </table>
            </div>
          </section>
          
        </div>
      </div>
    </main>
  );
}
