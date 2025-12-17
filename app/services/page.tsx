import { ShieldCheck, GraduationCap, HeartPulse } from "lucide-react";

export default function ServicesPage() {
  const services = [
    { title: "Seva Sindhu", icon: <ShieldCheck />, link: "https://sevasindhu.karnataka.gov.in/" },
    { title: "Education (Sakala)", icon: <GraduationCap />, link: "#" },
    { title: "Health Services", icon: <HeartPulse />, link: "#" },
  ];

  return (
    <div className="max-w-7xl mx-auto py-12 px-6 text-center">
      <h1 className="text-4xl font-bold mb-4">Citizen Services</h1>
      <p className="text-slate-600 mb-12">One-stop portal for all government online services.</p>
      <div className="grid md:grid-cols-3 gap-6">
        {services.map((s) => (
          <a key={s.title} href={s.link} className="p-10 border rounded-2xl hover:border-yellow-500 hover:bg-yellow-50 transition">
            <div className="flex justify-center mb-4 text-yellow-600">{s.icon}</div>
            <h3 className="text-xl font-semibold">{s.title}</h3>
          </a>
        ))}
      </div>
    </div>
  );
}