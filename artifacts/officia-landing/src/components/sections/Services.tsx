import { motion } from "framer-motion";
import { 
  UserPlus, 
  Wifi, 
  Wrench, 
  Sparkles, 
  Coffee, 
  Printer, 
  Users, 
  Sofa, 
  Laptop, 
  ShieldCheck, 
  AppWindow, 
  Mic 
} from "lucide-react";

export default function Services() {
  const services = [
    { title: "Recepcion y Office Manager", icon: <UserPlus className="w-6 h-6" /> },
    { title: "Internet Fibra Optica", icon: <Wifi className="w-6 h-6" /> },
    { title: "Mantenimiento", icon: <Wrench className="w-6 h-6" /> },
    { title: "Limpieza", icon: <Sparkles className="w-6 h-6" /> },
    { title: "Cafeteria", icon: <Coffee className="w-6 h-6" /> },
    { title: "Impresiones", icon: <Printer className="w-6 h-6" /> },
    { title: "Salas de reuniones", icon: <Users className="w-6 h-6" /> },
    { title: "Areas comunes", icon: <Sofa className="w-6 h-6" /> },
    { title: "Soporte IT", icon: <Laptop className="w-6 h-6" /> },
    { title: "Seguridad", icon: <ShieldCheck className="w-6 h-6" /> },
    { title: "Plataforma Officia", icon: <AppWindow className="w-6 h-6" />, highlight: true },
    { title: "Dictado clinico por IA", icon: <Mic className="w-6 h-6" />, highlight: true }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.3 } }
  };

  return (
    <section id="servicios" className="py-24">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-primary mb-6">
            Servicios
          </h2>
          <p className="text-lg text-primary/70 leading-relaxed">
            Te ofrecemos un espacio completo con recepcion y office manager, internet fibra optica, mantenimiento y limpieza constante. Ademas, cuentas con cafeteria, impresiones, salas de reuniones, areas comunes ideales para relajarte o socializar, soporte IT para resolver problemas tecnicos, seguridad garantizada y nuestra plataforma digital Officia incluida. Todo disenado para que trabajes comodamente y sin preocupaciones.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`p-6 rounded-2xl flex flex-col items-center text-center transition-colors ${
                service.highlight 
                  ? "bg-accent text-white shadow-lg border border-accent" 
                  : "glass-card text-primary hover:bg-white/80"
              }`}
            >
              <div className={`mb-4 p-3 rounded-xl ${service.highlight ? 'bg-white/20 text-white' : 'bg-primary/5 text-accent'}`}>
                {service.icon}
              </div>
              <h4 className="font-semibold">{service.title}</h4>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
