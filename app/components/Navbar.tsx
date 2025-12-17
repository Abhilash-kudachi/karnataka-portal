import Link from 'next/link';
import { Menu, Search } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            {/* Red and Yellow accent representing Karnataka Flag colors */}
            <div className="w-8 h-8 flex flex-col">
              <div className="bg-yellow-400 h-1/2 w-full"></div>
              <div className="bg-red-600 h-1/2 w-full"></div>
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              KARNATAKA <span className="text-red-600">PORTAL</span>
            </span>
          </div>
          
          <div className="hidden md:flex space-x-8 text-sm font-medium">
<Link href="/">Home</Link>
<Link href="/tourism">Tourism</Link>
<Link href="/services">Services</Link>
<Link href="/goverment">Goverment</Link>
      </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-slate-100 rounded-full">
              <Search size={20} />
            </button>
            <button className="md:hidden p-2">
              <Menu size={20} />
            </button>
            <button className="hidden md:block bg-yellow-500 text-black px-4 py-2 rounded-md text-sm font-semibold">
              ಕನ್ನಡ (KN)
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}