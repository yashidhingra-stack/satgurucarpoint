import { Menu, X, Phone } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Inventory', href: '#inventory' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Process', href: '#process' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed w-full bg-white border-b border-slate-200 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-3 md:gap-4 shrink-0">
            <div className="bg-gradient-to-br from-orange-400 to-orange-600 w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center shadow-md shrink-0">
              <span className="text-white font-black text-2xl md:text-3xl">S</span>
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-extrabold text-slate-900 leading-none tracking-tight">SATGURU <span className="text-orange-500">CAR POINT</span></h1>
              <p className="text-[9px] md:text-[11px] font-bold tracking-[1.5px] md:tracking-[2px] text-slate-500 uppercase mt-1 md:mt-1.5">Trusted Pre-Owned Dealer • Mohali</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            <div className="flex items-center gap-5 xl:gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-[12px] font-bold text-slate-600 hover:text-orange-500 transition-colors uppercase tracking-wide whitespace-nowrap"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-5 border-l border-slate-200 pl-5">
              <div className="text-right hidden xl:block">
                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-0.5">Call Us Now</div>
                <a href="tel:+918557090400" className="font-black text-slate-900 text-lg hover:text-orange-500 transition-colors flex items-center gap-1.5 whitespace-nowrap">
                  <Phone className="w-4 h-4 text-orange-500" />
                  +91 85570 90400
                </a>
              </div>
              <a
                href="#contact"
                className="bg-orange-500 text-white px-5 py-2.5 rounded-md text-[13px] font-bold hover:bg-orange-600 transition-colors border-none shadow-sm whitespace-nowrap"
              >
                BOOK TEST DRIVE
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-slate-900 focus:outline-none bg-slate-50 p-2 rounded-md"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 shadow-lg absolute w-full">
          <div className="px-4 pt-3 pb-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2.5 text-[13px] font-bold text-slate-700 hover:text-orange-500 hover:bg-slate-50 rounded uppercase tracking-wide"
              >
                {link.name}
              </a>
            ))}
            <div className="mt-4 pt-4 border-t border-slate-100 px-3">
              <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">Call Us Now</div>
              <a href="tel:+918557090400" className="font-black text-slate-900 text-lg hover:text-orange-500 transition-colors flex items-center gap-2 mb-4">
                <Phone className="w-5 h-5 text-orange-500" />
                +91 85570 90400
              </a>
              <a
                href="#contact"
                className="block text-center bg-orange-500 text-white px-4 py-3 rounded-md text-[13px] font-bold hover:bg-orange-600 transition-colors w-full"
              >
                BOOK TEST DRIVE
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
