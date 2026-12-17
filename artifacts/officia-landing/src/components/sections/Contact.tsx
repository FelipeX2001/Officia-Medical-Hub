import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Facebook, Twitter, Instagram, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contacto" className="py-24 bg-white/40">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-primary mb-6">
            Localización y contacto
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="glass-panel p-8">
              <h3 className="text-2xl font-bold text-primary mb-4 flex items-center gap-3">
                <MapPin className="text-accent" /> Ubicación
              </h3>
              <p className="text-primary font-medium mb-4">
                Calle Los Rosales I-21 — Urb. Miraflores, Los Rosales Mz H1 SUB LOTE
              </p>
              <p className="text-primary/70 leading-relaxed">
                Ubicado estratégicamente en Calle Los Rosales I-21 — Urb. Miraflores, Officia Medical Coworking ofrece comodidad y accesibilidad. Está a pocos minutos de avenidas principales, con fácil acceso al transporte público y cerca de hospitales y laboratorios médicos.
              </p>
            </div>

            <div className="glass-panel p-8">
              <h3 className="text-2xl font-bold text-primary mb-6 flex items-center gap-3">
                <Phone className="text-accent" /> Contactos
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-primary/10 pb-4">
                  <span className="font-medium text-primary">Mirella Arellano</span>
                  <a href="tel:980514905" className="text-accent hover:underline font-bold text-lg">980 514 905</a>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium text-primary">Renatto Arellano</span>
                  <a href="tel:969233274" className="text-accent hover:underline font-bold text-lg">969 233 274</a>
                </div>
              </div>

              <div className="mt-8 flex gap-4">
                <a href="https://www.facebook.com/officiamedicalcoworking" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors" data-testid="link-facebook" aria-label="Facebook de Officia">
                  <Facebook size={20} />
                </a>
                <a href="https://www.x.com/officiacoworking" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors" data-testid="link-twitter" aria-label="X (Twitter) de Officia">
                  <Twitter size={20} />
                </a>
                <a href="https://www.instagram.com/officiamedicalcoworking" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors" data-testid="link-instagram" aria-label="Instagram de Officia">
                  <Instagram size={20} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Map & Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="glass-card overflow-hidden h-64 border border-primary/10">
              {/* Map Placeholder - in a real app this would be an iframe */}
              <div className="w-full h-full bg-gray-200 relative flex items-center justify-center">
                <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=Piura,Peru&zoom=14&size=800x400&sensor=false')] opacity-50 bg-cover bg-center"></div>
                <div className="relative z-10 bg-white/90 backdrop-blur px-6 py-3 rounded-xl shadow-lg border border-primary/10 flex items-center gap-2">
                  <MapPin className="text-accent" size={20} />
                  <span className="font-medium text-primary">Calle Los Rosales I-21, Piura</span>
                </div>
              </div>
            </div>

            <div className="glass-panel p-8">
                <h3 className="text-2xl font-bold text-primary mb-6">Envíanos un mensaje</h3>
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center justify-center py-12 text-center gap-4"
                  data-testid="form-success"
                >
                  <CheckCircle2 className="w-16 h-16 text-emerald-500" />
                  <h4 className="text-2xl font-bold text-primary">Mensaje enviado</h4>
                  <p className="text-primary/70">Nos pondremos en contacto contigo muy pronto. Gracias por escribirnos.</p>
                  <Button
                    variant="outline"
                    className="mt-4 border-primary text-primary hover:bg-primary/5 rounded-xl"
                    onClick={() => setSubmitted(false)}
                  >
                    Enviar otro mensaje
                  </Button>
                </motion.div>
              ) : (
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
                  <div>
                    <input 
                      type="text" 
                      placeholder="Tu nombre completo" 
                      className="w-full bg-white/60 border border-primary/20 rounded-xl px-4 py-3 text-primary placeholder:text-primary/40 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent"
                      data-testid="input-name"
                    />
                  </div>
                  <div>
                    <input 
                      type="text" 
                      placeholder="Correo electrónico o teléfono"
                      className="w-full bg-white/60 border border-primary/20 rounded-xl px-4 py-3 text-primary placeholder:text-primary/40 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent"
                      data-testid="input-contact"
                    />
                  </div>
                  <div>
                    <textarea 
                      placeholder="¿En qué podemos ayudarte?"
                      rows={4}
                      className="w-full bg-white/60 border border-primary/20 rounded-xl px-4 py-3 text-primary placeholder:text-primary/40 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent resize-none"
                      data-testid="input-message"
                    ></textarea>
                  </div>
                  <Button 
                    type="submit"
                    className="w-full bg-primary text-white hover:bg-primary/90 rounded-xl font-medium shadow-lg py-6 h-auto text-lg mt-2"
                    data-testid="btn-submit-contact"
                  >
                    Enviar mensaje
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
