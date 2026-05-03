import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import medicalRoomImage from "@/assets/images/medical-room.png";
import dentalRoomImage from "@/assets/images/dental-room.png";

export default function Offices() {
  const medicalServices = [
    { text: "Secretaria y recepcion", new: false },
    { text: "Internet fibra optica WiFi", new: false },
    { text: "Plataforma Officia", new: true },
    { text: "Historia Clinica digital con IA", new: true },
    { text: "Portal del paciente y API personal", new: true },
    { text: "Impresora y papeleria", new: false },
    { text: "Limpieza y desinfeccion", new: false },
    { text: "Esterilizacion", new: false },
  ];

  const dentalServices = [
    { text: "Secretaria y recepcion", new: false },
    { text: "Internet fibra optica WiFi", new: false },
    { text: "Plataforma Officia", new: true },
    { text: "Historia Clinica digital con IA", new: true },
    { text: "Odontograma digital SVG con dictado por voz", new: true },
    { text: "Portal del paciente y API personal", new: true },
    { text: "Impresora y papeleria", new: false },
    { text: "Limpieza y desinfeccion", new: false },
    { text: "Esterilizacion", new: false },
  ];

  return (
    <section id="consultorios" className="py-24">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            Espacios disenados para la excelencia
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Medical Office */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass-card overflow-hidden flex flex-col h-full"
          >
            <div className="h-64 sm:h-80 overflow-hidden">
              <img 
                src={medicalRoomImage} 
                alt="Consultorio Medico" 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="p-8 md:p-10 flex flex-col flex-grow">
              <h3 className="text-3xl font-bold text-primary mb-6">Consultorio Medico</h3>
              <p className="text-primary/80 mb-8 leading-relaxed">
                Moderno consultorio con aire acondicionado, mobiliario de alto nivel, lavador, muebles de melamina con espejo, 1 escritorio, 1 silla para el doctor, 2 sillas de pacientes, camilla reclinable de 3 posiciones, coche de curaciones con insumos basicos.
              </p>
              
              <h4 className="font-bold text-primary mb-4">Servicios Incluidos:</h4>
              <ul className="space-y-3 mb-8 flex-grow">
                {medicalServices.map((service, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-primary/80">
                      {service.text}
                      {service.new && (
                        <span className="ml-2 inline-flex items-center justify-center bg-emerald-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider align-middle">
                          Nuevo
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
              
              <div className="bg-primary/5 p-5 rounded-xl border border-primary/10">
                <h4 className="font-bold text-primary mb-2 text-sm uppercase tracking-wide">Adicionales</h4>
                <p className="text-sm text-primary/70">Lockers, Direccion fiscal (12+ meses), Tensiómetro/tallimetro/balanza.</p>
              </div>
            </div>
          </motion.div>

          {/* Dental Office */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="glass-card overflow-hidden flex flex-col h-full"
          >
            <div className="h-64 sm:h-80 overflow-hidden">
              <img 
                src={dentalRoomImage} 
                alt="Consultorio Odontologico" 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="p-8 md:p-10 flex flex-col flex-grow">
              <h3 className="text-3xl font-bold text-primary mb-6">Consultorio Odontologico</h3>
              <p className="text-primary/80 mb-8 leading-relaxed">
                Moderno consultorio con aire acondicionado, mobiliario de alto nivel, lavador, muebles de melamina, 1 escritorio, 1 silla para el doctor, 1 silla acompañante, unidad dental electrica y moderna, pantalla LED con camara intraoral.
              </p>
              
              <h4 className="font-bold text-primary mb-4">Servicios Incluidos:</h4>
              <ul className="space-y-3 mb-8 flex-grow">
                {dentalServices.map((service, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-primary/80">
                      {service.text}
                      {service.new && (
                        <span className="ml-2 inline-flex items-center justify-center bg-emerald-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider align-middle">
                          Nuevo
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
              
              <div className="bg-primary/5 p-5 rounded-xl border border-primary/10">
                <h4 className="font-bold text-primary mb-2 text-sm uppercase tracking-wide">Adicionales</h4>
                <p className="text-sm text-primary/70">Rx portatil, RVG portatil, lampara halogena, ultrasonido, Lockers, Direccion fiscal.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
