import { MapPin } from "lucide-react";

export default function TourismPage() {
  const destinations = [
    { 
      name: "Hampi", 
      image: "https://plus.unsplash.com/premium_photo-1697730504977-26847b1f1f91?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8a2FybmF0YWthfGVufDB8fDB8fHww", 
      desc: "The magnificent ruins of the Vijayanagara Empire." 
    },
    { 
      name: "Mysuru Palace", 
      image: "https://plus.unsplash.com/premium_photo-1697729434815-40ab4970ebc1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGthcm5hdGFrYXxlbnwwfHwwfHx8MA%3D%3D", 
      desc: "An architectural masterpiece and the seat of the Kingdom of Mysore." 
    },
    { 
      name: "Coorg", 
      image: "https://media.istockphoto.com/id/476440083/photo/hill-station-coorg-india.webp?a=1&b=1&s=612x612&w=0&k=20&c=HvFW43z-zvUu-WvcfpSjvauOnHTOQ0u9C4CIWsCpl1Y=", 
      desc: "Misty hills and coffee plantations of the Western Ghats." 
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-yellow-500 py-16 text-center">
        <h1 className="text-4xl font-bold text-black">Explore Karnataka</h1>
        <p className="mt-2 text-black/80 text-lg">One State. Many Worlds.</p>
      </div>

      <div className="max-w-7xl mx-auto py-12 px-6 grid md:grid-cols-3 gap-8">
        {destinations.map((place) => (
          <div key={place.name} className="group cursor-pointer border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all">
            <div className="relative h-64">
              <img src={place.image} alt={place.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 text-yellow-600 mb-2">
                <MapPin size={18} />
                <span className="text-sm font-semibold uppercase tracking-wider">Karnataka</span>
              </div>
              <h3 className="text-2xl font-bold mb-2">{place.name}</h3>
              <p className="text-slate-600 leading-relaxed">{place.desc}</p>
              <button className="mt-4 text-red-600 font-bold hover:underline">View Guide →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}