import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Identidad", href: "#identidad" },
    { name: "Por qué Officia", href: "#por-que-officia" },
    { name: "Plataforma", href: "#plataforma" },
    { name: "IA", href: "#ia" },
    { name: "Consultorios", href: "#consultorios" },
    { name: "Servicios", href: "#servicios" },
    { name: "Contacto", href: "#contacto" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <a href="/" className="flex-shrink-0">
            <img
              src="https://i.postimg.cc/MKFFgLrm/Logo-Officia-jpg.png"
              alt="Officia Medical Coworking"
              referrerPolicy="no-referrer"
              className="w-32 md:w-48 mix-blend-multiply"
            />
          </a>

          {/* Desktop Nav */}
          <div className="hidden xl:flex items-center gap-5">
            <div className="flex items-center gap-4 2xl:gap-6">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="whitespace-nowrap text-sm font-medium text-primary hover:text-accent transition-colors"
                  data-testid={`nav-link-${link.name.toLowerCase().replace(/ /g, "-")}`}
                >
                  {link.name}
                </a>
              ))}
            </div>
            {/* TODO: Update URL to the real Officia app URL when available */}
            <a
              href="https://app.officia.pe"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="btn-login-nav"
              className="whitespace-nowrap text-sm font-semibold text-primary border border-primary/40 hover:border-primary hover:bg-primary/5 transition-all duration-200 rounded-xl px-4 py-2.5"
            >
              Iniciar sesión
            </a>
            <Button
              className="whitespace-nowrap bg-primary text-white hover:bg-primary/90 rounded-xl font-medium shadow-lg px-5 py-4 h-auto"
              data-testid="btn-agenda-nav"
            >
              Agenda una visita
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="xl:hidden text-primary p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-navigation" className="xl:hidden absolute top-full left-0 right-0 bg-white shadow-xl border-t border-border/50 px-4 py-6 flex flex-col space-y-4 max-h-[calc(100dvh-5rem)] overflow-y-auto">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-base font-medium text-primary py-2 border-b border-border/50"
              onClick={() => setMobileMenuOpen(false)}
              data-testid={`nav-link-mobile-${link.name.toLowerCase().replace(/ /g, "-")}`}
            >
              {link.name}
            </a>
          ))}
          {/* TODO: Update URL to the real Officia app URL when available */}
          <a
            href="https://app.officia.pe"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="btn-login-nav-mobile"
            className="w-full text-center text-base font-semibold text-primary border border-primary/40 hover:border-primary hover:bg-primary/5 transition-all duration-200 rounded-xl px-5 py-3"
          >
            Iniciar sesión
          </a>
          <Button
            className="w-full bg-primary text-white rounded-xl font-medium shadow-lg py-6 h-auto mt-4"
            data-testid="btn-agenda-nav-mobile"
          >
            Agenda una visita
          </Button>
        </div>
      )}
    </nav>
  );
}
