import { motion } from "framer-motion";
import { Camera, Car, Hospital, Coffee, Activity } from "lucide-react";

export default function Security() {
  const points = [
    {
      title: "Vigilancia 24/7",
      description: "Sistema de seguridad con cámaras y vigilancia.",
      icon: <Camera className="w-8 h-8 text-accent" />
    },
    {
      title: "Parqueo",
      description: "Estacionamiento privado a disponibilidad.",
      icon: <Car className="w-8 h-8 text-accent" />
    },
    {
      title: "Salud cercana",
      description: "Establecimientos de salud cercanos, como EsSalud y clínicas privadas.",
      icon: <Hospital className="w-8 h-8 text-accent" />
    },
    {
      title: "Gastronomía",
      description: "Amplia oferta de cafeterías y restaurantes cercanos.",
      icon: <Coffee className="w-8 h-8 text-accent" />
    },
    {
      title: "Ecosistema médico",
      description: "Farmacias y principales centros de diagnóstico en la zona.",
      icon: <Activity className="w-8 h-8 text-accent" />
    }
  ];

  return (
    <section id="seguridad" className="py-24 bg-primary text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-3 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Comodidad y Seguridad
            </h2>
            <div className="w-20 h-2 bg-accent rounded-full mb-6"></div>
            <p className="text-white/70 text-lg leading-relaxed">
              Tu tranquilidad y la de tus pacientes es nuestra prioridad. Officia está ubicado en una zona estratégica y segura, diseñada para ofrecer la mejor experiencia.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-2 grid sm:grid-cols-2 gap-6"
          >
            {points.map((point, index) => (
              <div 
                key={index} 
                className={`dark-glass-card p-6 flex gap-5 items-start ${index === 4 ? "sm:col-span-2 md:col-span-1 md:col-start-1" : ""}`}
              >
                <div className="bg-white/10 p-3 rounded-xl shrink-0">
                  {point.icon}
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">{point.title}</h4>
                  <p className="text-white/60 text-sm leading-relaxed">{point.description}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
