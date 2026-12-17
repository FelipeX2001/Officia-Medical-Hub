import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/images/hero-reception.png";

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center pt-24 pb-16 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Recepción moderna de Officia Medical Coworking"
          className="w-full h-full object-cover object-center opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/50" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-semibold mb-6 border border-primary/20 shadow-sm backdrop-blur-sm">
              El primer coworking médico del norte del país con plataforma de gestión clínica y dictado por IA incluidos.
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-primary leading-tight mb-2">
              Medical Coworking
            </h1>
            <h2 className="text-4xl md:text-6xl font-light text-accent mb-8">
              Officia
            </h2>
            
            <p className="text-lg md:text-xl text-primary/80 mb-10 max-w-2xl leading-relaxed font-medium">
              Consultorios médicos y odontológicos totalmente equipados, operados con tecnología propia: agenda inteligente, expediente clínico digital, odontograma SVG y dictado por voz con IA.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                className="bg-primary text-white hover:bg-primary/90 rounded-xl font-medium shadow-lg px-8 py-6 h-auto text-lg"
                data-testid="btn-agenda-hero"
              >
                Agenda una visita
              </Button>
              <Button
                variant="outline"
                className="border-primary text-primary hover:bg-primary/5 rounded-xl font-medium px-8 py-6 h-auto text-lg bg-transparent"
                data-testid="btn-plataforma-hero"
                onClick={() => document.getElementById('plataforma')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Conoce la plataforma
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
