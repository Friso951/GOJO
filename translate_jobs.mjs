import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://egwxhvpbzgocytzcfbuf.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVnd3hodnBiemdvY3l0emNmYnVmIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NjAyMDQ5NSwiZXhwIjoyMDkxNTk2NDk1fQ.KSUxwrFKxGy29-m1f_ZVM_j0ouc9pyWdL6EivR0f6mE'
);

async function run() {
  console.log("Deleting old English jobs from live database...");
  const { error: delErr } = await supabase.from('jobs').delete().neq('id', '00000000-0000-0000-0000-000000000000'); // deletes all
  if (delErr) { console.error("Error deleting", delErr); return; }

  const dutchJobs = [
    {
      title: 'Sous-Chef',
      description: 'We zijn op zoek naar een ervaren Sous-Chef om onze keuken te versterken, met een focus op de authentieke Ethiopische keuken en het managen van de drukke diensten. Je zorgt voor hoge gerechtsstandaarden en bewaakt onze culinaire visie.',
      requirements: 'Minimaal 3 jaar ervaring in een drukke keuken. Diepe waardering voor Ethiopische kruiden en traditionele kookmethodes is een grote pre. Sterke leiderschapsvaardigheden en een echte teamplayer.'
    },
    {
      title: 'Bediening / Gastheer(vrouw)',
      description: 'Sluit je aan bij ons dynamische team! Je bent primair verantwoordelijk voor uitstekende gastvrijheid, je legt ons unieke menu met plezier uit aan gasten die nog onbekend zijn met de Ethiopische keuken, en je zorgt steevast voor een warme "Gojo" (thuis) ervaring.',
      requirements: 'Eerdere horeca-ervaring is gewenst. Uitstekende communicatieve vaardigheden in het Nederlands en Engels. Een ware passie voor horeca en gretig om bij te leren over de Ethiopische cultuur.'
    },
    {
       title: 'Keukenhulp / Afwasser',
       description: 'Een essentiële rol in ons team. Je zorgt ervoor dat de keuken soepel, schoon en georganiseerd blijft draaien. Jouw taken bevatten het afwassen, voorbereidend kookwerk (prep) en natuurlijk het bewaken van de hygiënestandaarden.',
       requirements: 'Geen specifieke eerdere ervaring vereist, maar een sterke werkethiek en kunnen presteren in een dynamische keuken is cruciaal. Je bent simpelweg een extreem betrouwbare teamspeler.'
    }
  ];

  console.log("Inserting Dutch jobs into live database...");
  const { error: insErr } = await supabase.from('jobs').insert(dutchJobs);
  if (insErr) { console.error("Error inserting", insErr); return; }
  
  console.log("Live Supabase database successfully translated to Dutch!");
}

run();
