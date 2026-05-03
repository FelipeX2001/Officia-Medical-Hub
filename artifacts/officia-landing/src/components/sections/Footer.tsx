import { Facebook, Twitter, Instagram, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-white py-16 border-t border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-3 gap-12 items-center md:items-start mb-12">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <img
              src="https://i.postimg.cc/MKFFgLrm/Logo-Officia-jpg.png"
              alt="Officia Medical Coworking"
              referrerPolicy="no-referrer"
              className="w-48 mix-blend-multiply brightness-0 invert mb-6"
            />
            <p className="text-white/60 max-w-sm">
              Tu consultorio, sin la carga administrativa. Tu software clinico, sin licencias adicionales.
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="font-bold text-lg mb-6">Contacto</h4>
            <div className="space-y-4">
              <p className="flex items-center justify-center md:justify-start gap-3 text-white/70">
                <MapPin className="text-accent shrink-0" size={18} />
                Calle Los Rosales I-21 — Urb. Miraflores
              </p>
              <p className="flex items-center justify-center md:justify-start gap-3 text-white/70">
                <Phone className="text-accent shrink-0" size={18} />
                980 514 905 / 969 233 274
              </p>
            </div>
          </div>
          
          <div className="flex flex-col items-center md:items-end">
            <h4 className="font-bold text-lg mb-6">Siguenos</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-accent hover:text-white transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-accent hover:text-white transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-accent hover:text-white transition-colors">
                <Instagram size={18} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-white/40 text-sm">
            © 2025 Officia Medical Coworking. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
