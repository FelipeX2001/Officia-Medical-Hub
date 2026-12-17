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
      description: "Vistas mensual, semanal y diaria. Detección de conflictos en tiempo real. Creación de citas con un clic. Reservas de espacios independientes de las citas clínicas.",
      icon: <CalendarDays className="w-6 h-6 text-primary" />
    },
    {
      title: "Panel y métricas",
      description: "Indicadores operativos: citas del día, ocupación de espacios y pacientes nuevos. Gráficos para analizar la actividad de la clínica.",
      icon: <BarChart3 className="w-6 h-6 text-primary" />
    },
    {
      title: "Pacientes y expediente clínico",
      description: "Ficha completa con documento, edad, grupo sanguíneo, alergias y contactos. Anamnesis y notas clínicas versionadas.",
      icon: <FileBox className="w-6 h-6 text-primary" />
    },
    {
      title: "Odontograma digital",
      description: "Editor SVG con notación FDI para adultos y niños. Diagnósticos por superficie o pieza completa. Modo de dictado integrado.",
      icon: <Stethoscope className="w-6 h-6 text-primary" />
    },
    {
      title: "Dictado clínico con IA",
      description: "Historia clínica y odontograma por voz, estructurados automáticamente.",
      icon: <Mic className="w-6 h-6 text-primary" />
    },
    {
      title: "Espacios y convenios",
      description: "Gestión de consultorios y salas. Portales para laboratorios y aseguradoras.",
      icon: <Building2 className="w-6 h-6 text-primary" />
    },
    {
      title: "Notificaciones inteligentes",
      description: "Por evento: reserva creada, cita actualizada, resultado de examen. Filtradas por rol.",
      icon: <BellRing className="w-6 h-6 text-primary" />
    },
    {
      title: "API pública con claves de acceso",
      description: "Endpoints REST versionados para integrar bots de WhatsApp, automatizaciones y asistentes virtuales. Incluye documentación interactiva.",
      icon: <Code2 className="w-6 h-6 text-primary" />
    },
    {
      title: "Seguridad de extremo a extremo",
      description: "Sesiones en el servidor, contraseñas con bcrypt, cambio obligatorio en el primer inicio de sesión, aislamiento por espacio de trabajo, claves de API cifradas y validación en cada endpoint.",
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
            Todo lo que tu clínica necesita, en un solo software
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
