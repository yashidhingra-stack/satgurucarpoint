import { CarFront, MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-white border-t border-slate-200 text-[12px] mt-6">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-orange-500 w-8 h-8 rounded flex items-center justify-center">
                <span className="text-white font-black text-lg">S</span>
              </div>
              <div>
                <div className="font-bold text-slate-900 leading-none">Satguru Car Point</div>
                <div className="text-[9px] text-slate-500 uppercase tracking-wider font-bold mt-0.5">Pre-Owned Dealer</div>
              </div>
            </div>
            <a 
              href="https://www.google.com/maps/search/?api=1&query=30.688344,76.691200"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-1.5 text-slate-600 text-[11px] leading-relaxed mb-4 hover:text-orange-500 transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span>
                Opposite Hero Homes, Sector 89<br/>Mohali, Punjab 140308
              </span>
            </a>
          </div>

          <div>
            <div className="card-title">Quick Links</div>
            <ul className="space-y-1.5 text-[11px] font-semibold">
              <li><a href="#home" className="text-slate-600 hover:text-orange-500">Home</a></li>
              <li><a href="#about" className="text-slate-600 hover:text-orange-500">About Us</a></li>
              <li><a href="#services" className="text-slate-600 hover:text-orange-500">Services</a></li>
              <li><a href="#process" className="text-slate-600 hover:text-orange-500">Our Process</a></li>
            </ul>
          </div>

          <div>
            <div className="card-title">Contact Info</div>
            <div className="space-y-2 text-[11px] text-slate-600 leading-relaxed">
              <div>
                <strong className="text-slate-900">Phone: </strong>
                <a href="tel:+918557090400" className="hover:text-orange-500 transition-colors">+91 85570 90400</a>
              </div>
              <div>
                <strong className="text-slate-900">Email: </strong>
                <a href="mailto:info@satgurucarpoint.in" className="hover:text-orange-500 transition-colors">info@satgurucarpoint.in</a>
              </div>
              <div>
                <strong className="text-slate-900">Website: </strong>
                <a href="https://satgurucarpoint.in" target="_blank" rel="noopener noreferrer" className="hover:text-orange-500 transition-colors font-bold text-orange-600">
                  www.satgurucarpoint.in
                </a>
              </div>
            </div>
          </div>
          
          <div>
            <div className="card-title">Business Hours</div>
            <div className="space-y-1 text-[11px]">
              <div className="flex justify-between border-b border-slate-100 pb-1 mb-1">
                <span className="text-slate-600">Mon – Sat:</span>
                <span className="font-bold text-slate-900">9:30 AM – 7:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Sunday:</span>
                <span className="font-bold text-orange-500">By Appointment Only</span>
              </div>
            </div>
          </div>

        </div>
      </div>
      
      <div className="border-t border-slate-100 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-[10px] text-slate-500 font-medium flex-1 text-right">
            © {new Date().getFullYear()} Satguru Car Point. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
