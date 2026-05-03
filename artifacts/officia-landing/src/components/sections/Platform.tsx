import { motion } from "framer-motion";
import { Shield, Calendar, Palette, Mic, Stethoscope, Key, Layers, TestTube, UserCircle } from "lucide-react";

export default function Platform() {
  const features = [
    {
      title: "Disenada para coworking medico",
      description: "A diferencia de un EMR generico, esta pensada para que multiples doctores compartan recursos sin ver pacientes ajenos.",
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
      title: "Dictado clinico por voz con IA",
      description: "Dicta la consulta y el odontograma. La IA transcribe, estructura y organiza. Sin teclado.",
      icon: <Mic className="w-6 h-6 text-accent" />
    },
    {
      title: "Odontograma digital SVG",
      description: "Editor visual por superficie (FDI 11-48 adulto, 51-85 nino) con diagnosticos por cara o pieza completa.",
      icon: <Stethoscope className="w-6 h-6 text-accent" />
    },
    {
      title: "API publica con tu propia API key",
      description: "Automatiza con bots de WhatsApp o integraciones sin exponer datos de otros doctores.",
      icon: <Key className="w-6 h-6 text-accent" />
    },
    {
      title: "Aislamiento por workspace",
      description: "Cada doctor solo ve a sus pacientes y citas. El admin orquesta toda la clinica.",
      icon: <Shield className="w-6 h-6 text-accent" />
    },
    {
      title: "Portal para laboratorios y convenios",
      description: "Reciben solicitudes de examenes y suben resultados sin acceso al expediente completo.",
      icon: <TestTube className="w-6 h-6 text-accent" />
    },
    {
      title: "Portal del paciente",
      description: "Tus pacientes acceden a su expediente, citas, recetas y examenes desde su propia cuenta.",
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
            Te damos un sistema operativo para tu clinica.
          </h3>
          <p className="text-lg md:text-xl text-white/70 leading-relaxed max-w-3xl mx-auto">
            Officia Medical Coworking es el unico espacio que incluye su propia plataforma de gestion clinica disenada especificamente para coworkings medicos. Mientras otros coworkings te dan paredes y un escritorio, nosotros te damos un ecosistema digital completo para que tu, tus pacientes, tu equipo y tus aliados trabajen en sincronia.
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
