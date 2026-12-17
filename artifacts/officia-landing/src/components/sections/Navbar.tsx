import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    const closeOnDesktopResize = () => {
      if (window.innerWidth >= 960) setMobileMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnDesktopResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnDesktopResize);
    };
  }, [mobileMenuOpen]);

  const links = [
    { name: "Identidad", href: "#identidad" },
    { name: "Por qué Officia", href: "#por-que-officia" },
    { name: "Plataforma", href: "#plataforma" },
    { name: "IA", href: "#ia" },
    { name: "Consultorios", href: "#consultorios" },
    { name: "Servicios", href: "#servicios" },
    { name: "Contacto", href: "#contacto" },
  ];
  const desktopLinks = links.filter(
    (link) => !["#identidad", "#ia", "#servicios"].includes(link.href),
  );
  const additionalLinks = links.filter(
    (link) => ["#identidad", "#ia", "#servicios"].includes(link.href),
  );

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 xl:px-8">
        <div className="header-inner flex items-center justify-between">
          <a href="/" className="flex-shrink-0">
            <img
              src="https://i.postimg.cc/MKFFgLrm/Logo-Officia-jpg.png"
              alt="Officia Medical Coworking"
              referrerPolicy="no-referrer"
              className="w-28 md:w-32 xl:w-40 mix-blend-multiply"
            />
          </a>

          {/* Desktop Nav */}
          <div className="desktop-header-links">
            {desktopLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="whitespace-nowrap text-xs 2xl:text-sm font-medium text-primary transition-colors hover:text-accent hover:underline decoration-accent decoration-2 underline-offset-8"
                data-testid={`nav-link-${link.name.toLowerCase().replace(/ /g, "-")}`}
              >
                {link.name}
              </a>
            ))}
            <details
              className="desktop-more-menu relative"
              open={moreMenuOpen}
              onToggle={(event) => setMoreMenuOpen(event.currentTarget.open)}
              onKeyDown={(event) => {
                if (event.key === "Escape") setMoreMenuOpen(false);
              }}
            >
              <summary className="flex cursor-pointer list-none items-center gap-1 whitespace-nowrap text-xs font-medium text-primary transition-colors hover:text-accent hover:underline decoration-accent decoration-2 underline-offset-8 [&::-webkit-details-marker]:hidden">
                Más
                <ChevronDown size={14} className="transition-transform" />
              </summary>
              {moreMenuOpen && (
                <div className="absolute left-1/2 top-full z-[70] mt-4 flex min-w-44 -translate-x-1/2 flex-col rounded-xl border border-primary/10 bg-white p-2 shadow-xl">
                  {additionalLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      className="whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary/5 hover:text-accent hover:underline decoration-accent underline-offset-4"
                      data-testid={`nav-link-${link.name.toLowerCase().replace(/ /g, "-")}`}
                      onClick={() => setMoreMenuOpen(false)}
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
              )}
            </details>
          </div>

          <div className="desktop-header-actions">
            {/* TODO: Update URL to the real Officia app URL when available */}
            <a
              href="https://app.officia.pe"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="btn-login-nav"
              className="whitespace-nowrap text-xs font-semibold text-primary border border-primary/40 hover:border-primary hover:bg-primary/5 transition-all duration-200 rounded-xl px-3 py-2"
            >
              Iniciar sesión
            </a>
            <Button
              className="whitespace-nowrap bg-primary text-white hover:bg-primary/90 rounded-xl font-medium shadow-lg px-3 py-3 h-auto text-xs"
              data-testid="btn-agenda-nav"
            >
              Agenda una visita
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="mobile-header-toggle text-primary p-2"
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
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-[60] bg-primary/40 backdrop-blur-sm mobile-navigation-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.aside
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label="Menú de navegación"
              className="absolute right-0 top-0 flex h-full w-[min(86vw,22rem)] flex-col overflow-y-auto bg-white px-6 pb-8 pt-5 shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.24, ease: "easeOut" }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-5 flex items-center justify-between border-b border-primary/10 pb-4">
                <img
                  src="https://i.postimg.cc/MKFFgLrm/Logo-Officia-jpg.png"
                  alt="Officia Medical Coworking"
                  referrerPolicy="no-referrer"
                  className="w-36 mix-blend-multiply"
                />
                <button
                  type="button"
                  className="rounded-full p-2 text-primary hover:bg-primary/5"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Cerrar menú"
                >
                  <X size={24} />
                </button>
              </div>
              <nav className="flex flex-col">
                {links.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="border-b border-primary/10 py-3.5 text-base font-medium text-primary transition-colors hover:text-accent"
                    onClick={() => setMobileMenuOpen(false)}
                    data-testid={`nav-link-mobile-${link.name.toLowerCase().replace(/ /g, "-")}`}
                  >
                    {link.name}
                  </a>
                ))}
              </nav>
              {/* TODO: Update URL to the real Officia app URL when available */}
              <a
                href="https://app.officia.pe"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="btn-login-nav-mobile"
                className="mt-6 w-full rounded-xl border border-primary/30 px-5 py-3 text-center text-base font-semibold text-primary transition-all hover:border-primary hover:bg-primary/5"
                onClick={() => setMobileMenuOpen(false)}
              >
                Iniciar sesión
              </a>
              <Button
                className="mt-3 h-auto w-full rounded-xl bg-primary py-4 font-medium text-white shadow-lg hover:bg-primary/90"
                data-testid="btn-agenda-nav-mobile"
                onClick={() => setMobileMenuOpen(false)}
              >
                Agenda una visita
              </Button>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
