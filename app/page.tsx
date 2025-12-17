import Hero from "@/app/components/Hero";
import { Landmark, Briefcase, ShieldCheck } from "lucide-react";

const sections = [
  { title: "Tourism", icon: <Landmark />, desc: "Explore world heritage sites and scenic hill stations." },
  { title: "E-Governance", icon: <ShieldCheck />, desc: "Access Seva Sindhu and Sakala services online." },
  { title: "Invest Karnataka", icon: <Briefcase />, desc: "India's leading destination for innovation and startups." },
];

export default function Home() {
  return (
    <>
      <Hero />
      <div className="max-w-7xl mx-auto py-16 px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {sections.map((item) => (
            <div key={item.title} className="p-8 bg-white border rounded-xl hover:shadow-lg transition">
              <div className="text-yellow-600 mb-4">{item.icon}</div>
              <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
              <p className="text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}