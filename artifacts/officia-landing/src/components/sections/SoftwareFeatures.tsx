import { motion } from "framer-motion";
import { 
  CalendarDays, 
  BarChart3, 
  FileBox, 
  Stethoscope, 
  Mic, 
  Building2, 
  BellRing, 
  Code2, 
  LockKeyhole 
} from "lucide-react";

export default function SoftwareFeatures() {
  const features = [
    {
      title: "Agenda y reservas",
      description: "Vistas mensual, semanal y diaria. Deteccion de conflictos en tiempo real. Click-to-create. Reservas de espacios independientes a las citas clinicas.",
      icon: <CalendarDays className="w-6 h-6 text-primary" />
    },
    {
      title: "Dashboard y metricas",
      description: "KPIs operativos: citas del dia, ocupacion de espacios, pacientes nuevos. Vista de metricas con graficos para analisis de la clinica.",
      icon: <BarChart3 className="w-6 h-6 text-primary" />
    },
    {
      title: "Pacientes y expediente clinico",
      description: "Ficha completa con documento, edad, grupo sanguineo, alergias, contactos. Anamnesis y notas clinicas versionadas.",
      icon: <FileBox className="w-6 h-6 text-primary" />
    },
    {
      title: "Odontograma digital",
      description: "Editor SVG con notacion FDI (adulto y nino). Diagnosticos por superficie o pieza completa. Modo dictado integrado.",
      icon: <Stethoscope className="w-6 h-6 text-primary" />
    },
    {
      title: "Dictado clinico con IA",
      description: "Historia clinica y odontograma por voz, estructurados automaticamente.",
      icon: <Mic className="w-6 h-6 text-primary" />
    },
    {
      title: "Espacios y convenios",
      description: "Gestion de consultorios y salas. Portales para laboratorios y aseguradoras.",
      icon: <Building2 className="w-6 h-6 text-primary" />
    },
    {
      title: "Notificaciones inteligentes",
      description: "Por evento: reserva creada, cita actualizada, resultado de examen. Filtradas por rol.",
      icon: <BellRing className="w-6 h-6 text-primary" />
    },
    {
      title: "API publica con API Keys",
      description: "Endpoints REST versionados para integrar bots de WhatsApp, automatizaciones y asistentes virtuales. Documentacion interactiva incluida.",
      icon: <Code2 className="w-6 h-6 text-primary" />
    },
    {
      title: "Seguridad de extremo a extremo",
      description: "Sesiones server-side, contrasenas bcrypt, cambio forzado en primer login, scoping por workspace, hash de API keys, validacion en cada endpoint.",
      icon: <LockKeyhole className="w-6 h-6 text-primary" />
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="funciones" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-primary mb-6">
            Todo lo que tu clinica necesita, en un solo software
          </h2>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass-card p-8 hover:bg-white/80 transition-colors"
            >
              <div className="bg-primary/5 p-4 rounded-xl inline-block mb-6">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold mb-4 text-primary">{feature.title}</h4>
              <p className="text-primary/70 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
