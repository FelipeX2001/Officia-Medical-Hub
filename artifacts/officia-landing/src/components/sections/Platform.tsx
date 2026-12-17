import { motion } from "framer-motion";
import { Shield, Calendar, Palette, Mic, Stethoscope, Key, Layers, TestTube, UserCircle } from "lucide-react";

export default function Platform() {
  const features = [
    {
      title: "Diseñada para coworking médico",
      description: "A diferencia de un EMR genérico, está pensada para que varios profesionales compartan recursos sin acceder a los pacientes de otros.",
      icon: <Layers className="w-6 h-6 text-accent" />
    },
    {
      title: "Agenda y reservas unificadas",
      description: "Una sola vista detecta conflictos de doctor y de consultorio en tiempo real. Nada de citas dobles.",
      icon: <Calendar className="w-6 h-6 text-accent" />
    },
    {
      title: "Color propio en la agenda",
      description: "Cada doctor tiene su paleta personalizada para identificar sus citas de un vistazo.",
      icon: <Palette className="w-6 h-6 text-accent" />
    },
    {
      title: "Dictado clínico por voz con IA",
      description: "Dicta la consulta y el odontograma. La IA transcribe, estructura y organiza. Sin teclado.",
      icon: <Mic className="w-6 h-6 text-accent" />
    },
    {
      title: "Odontograma digital SVG",
      description: "Editor visual por superficie (FDI 11-48 para adultos y 51-85 para niños), con diagnósticos por cara o pieza completa.",
      icon: <Stethoscope className="w-6 h-6 text-accent" />
    },
    {
      title: "API pública con tu propia clave",
      description: "Automatiza con bots de WhatsApp o integraciones sin exponer datos de otros doctores.",
      icon: <Key className="w-6 h-6 text-accent" />
    },
    {
      title: "Aislamiento por workspace",
      description: "Cada profesional solo ve a sus pacientes y citas. El administrador coordina toda la clínica.",
      icon: <Shield className="w-6 h-6 text-accent" />
    },
    {
      title: "Portal para laboratorios y convenios",
      description: "Reciben solicitudes de exámenes y suben resultados sin acceder al expediente completo.",
      icon: <TestTube className="w-6 h-6 text-accent" />
    },
    {
      title: "Portal del paciente",
      description: "Tus pacientes acceden a su expediente, citas, recetas y exámenes desde su propia cuenta.",
      icon: <UserCircle className="w-6 h-6 text-accent" />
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
    <section id="plataforma" className="py-24 bg-primary text-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white">
            No solo te damos un consultorio.
          </h2>
          <h3 className="text-2xl md:text-3xl text-accent font-medium mb-8">
            Te damos un sistema operativo para tu clínica.
          </h3>
          <p className="text-lg md:text-xl text-white/70 leading-relaxed max-w-3xl mx-auto">
            Officia Medical Coworking es el único espacio que incluye una plataforma propia de gestión clínica, diseñada específicamente para coworkings médicos. Mientras otros coworkings te ofrecen paredes y un escritorio, nosotros te damos un ecosistema digital completo para que tú, tus pacientes, tu equipo y tus aliados trabajen en sincronía.
          </p>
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
              className="dark-glass-card p-8 hover:bg-white/10 transition-colors"
            >
              <div className="bg-white/5 p-4 rounded-xl inline-block mb-6">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold mb-4 text-white">{feature.title}</h4>
              <p className="text-white/60 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
