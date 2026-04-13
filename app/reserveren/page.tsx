"use client";

import { useState } from "react";

export default function Reservations() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errMsg, setErrMsg] = useState("");
  const [dateStr, setDateStr] = useState("");
  const [dateError, setDateError] = useState("");

  // Helper to generate time slots from 17:00 to 21:30
  const timeSlots = [];
  for (let h = 17; h <= 21; h++) {
    for (let m of ["00", "30"]) {
      timeSlots.push(`${h}:${m}`);
    }
  }
  timeSlots.push("22:00");

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (!val) {
      setDateStr("");
      setDateError("");
      return;
    }
    
    // Check if the selected day is Wed-Sat (3,4,5,6) 
    // Sunday=0, Monday=1, Tuesday=2
    const d = new Date(val);
    const day = d.getDay();
    
    if (day === 0 || day === 1 || day === 2) {
      setDateError("Wij zijn helaas gesloten op zondag, maandag en dinsdag.");
      setDateStr("");
    } else {
      setDateError("");
      setDateStr(val);
    }
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (dateError || !dateStr) {
      setErrMsg("Kies een geldige reserveringsdatum.");
      return;
    }

    setStatus("loading");
    setErrMsg("");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Aanvraag mislukt.");
      }

      setStatus("success");
    } catch (err: unknown) {
      setErrMsg((err as Error).message);
      setStatus("error");
    }
  }

  // Get today's date formatted for min attribute
  const today = new Date().toISOString().split("T")[0];

  return (
    <main className="min-h-screen bg-off-white py-16 px-4 flex justify-center border-t border-stone-200">
      <div className="w-full max-w-2xl bg-white p-10 rounded-lg shadow-xl border border-stone-100">
        <h1 className="font-headline text-4xl text-deep-red font-bold mb-2 text-center">Tafel Reserveren</h1>
        <p className="text-center font-body text-text/70 mb-8 italic">Woensdag t/m Zaterdag van 17:00 tot 22:00</p>
        
        {status === "success" ? (
          <div className="bg-green-50 p-6 rounded-lg text-center text-green-800 border border-green-200">
            <h3 className="font-headline text-2xl mb-2">Bedankt voor uw reservering!</h3>
            <p className="font-body">Wij hebben uw aanvraag in goede orde ontvangen en kijken ernaar uit u te verwelkomen.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block font-body font-semibold text-text mb-2">Naam</label>
                <input required name="name" type="text" className="w-full border border-gray-200 p-3 rounded outline-none focus:border-gold transition-colors" />
              </div>
              <div>
                <label className="block font-body font-semibold text-text mb-2">E-mailadres</label>
                <input required name="email" type="email" className="w-full border border-gray-200 p-3 rounded outline-none focus:border-gold transition-colors" />
              </div>
              <div>
                <label className="block font-body font-semibold text-text mb-2">Telefoonnummer</label>
                <input required name="phone" type="tel" className="w-full border border-gray-200 p-3 rounded outline-none focus:border-gold transition-colors" />
              </div>
              <div>
                <label className="block font-body font-semibold text-text mb-2">Aantal Gasten</label>
                <input required name="guests" type="number" min="1" max="25" className="w-full border border-gray-200 p-3 rounded outline-none focus:border-gold transition-colors" />
              </div>
              
              <div className="md:col-span-1 border-t md:border-t-0 pt-4 md:pt-0 border-stone-200">
                <label className="block font-body font-semibold text-text mb-2">Datum</label>
                <input 
                  required 
                  name="date" 
                  type="date" 
                  min={today}
                  value={dateStr}
                  onChange={handleDateChange}
                  className={`w-full border p-3 rounded outline-none transition-colors ${dateError ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-gold'}`} 
                />
                {dateError && <p className="text-red-500 text-xs mt-2 font-body">{dateError}</p>}
              </div>

              <div className="md:col-span-1 pt-4 md:pt-0">
                <label className="block font-body font-semibold text-text mb-2">Tijd</label>
                <select required name="time" className="w-full border border-gray-200 p-3 rounded outline-none focus:border-gold transition-colors bg-white">
                  <option value="">Kies een tijd...</option>
                  {timeSlots.map(time => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="pt-2">
              <label className="block font-body font-semibold text-text mb-2">Speciale Verzoeken / Dieetwensen</label>
              <textarea name="specialRequests" rows={3} placeholder="Bijv. Een kinderstoel nodig of glutenvrije injera" className="w-full border border-gray-200 p-3 rounded outline-none focus:border-gold transition-colors"></textarea>
            </div>
            
            {status === "error" && (
              <p className="text-red-500 text-sm font-semibold text-center">{errMsg}</p>
            )}

            <button disabled={status === "loading"} type="submit" className="w-full bg-deep-red text-white py-4 mt-4 rounded-lg font-body font-bold tracking-widest uppercase hover:bg-gold transition-colors duration-300">
               {status === "loading" ? "Wordt verstuurd..." : "Reservering Aanvragen"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
