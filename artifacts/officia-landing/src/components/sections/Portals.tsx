import { motion } from "framer-motion";
import { ShieldCheck, UserCog, Stethoscope, User, FlaskConical, Lock } from "lucide-react";

export default function Portals() {
  const portals = [
    {
      title: "Administrador",
      description: "Gestiona staff, doctores, espacios, convenios, metricas y todas las API keys.",
      icon: <ShieldCheck className="w-10 h-10 text-accent" />
    },
    {
      title: "Doctor / Staff",
      description: "Ve solo sus pacientes y citas. Edita su agenda, expedientes y API keys.",
      icon: <UserCog className="w-10 h-10 text-accent" />
    },
    {
      title: "Odontologo",
      description: "Acceso de doctor + editor de odontograma con dictado por voz.",
      icon: <Stethoscope className="w-10 h-10 text-accent" />
    },
    {
      title: "Paciente",
      description: "Ve su expediente, citas, examenes y medicamentos.",
      icon: <User className="w-10 h-10 text-accent" />
    },
    {
      title: "Convenio / Laboratorio",
      description: "Recibe solicitudes de examenes y sube resultados en PDF.",
      icon: <FlaskConical className="w-10 h-10 text-accent" />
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
    <section id="portales" className="py-24 bg-primary text-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Cada usuario entra a su propio mundo
          </h2>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
        >
          {portals.map((portal, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`dark-glass-card p-8 flex flex-col items-center text-center ${
                index === 3 || index === 4 ? "lg:col-span-1" : ""
              } ${index === 3 ? "lg:col-start-1" : ""} ${index === 4 ? "lg:col-start-2" : ""}`}
            >
              <div className="bg-white/10 p-5 rounded-2xl mb-6">
                {portal.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{portal.title}</h3>
              <p className="text-white/70">
                {portal.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-2xl flex flex-col sm:flex-row items-center gap-4 max-w-4xl mx-auto"
        >
          <div className="bg-emerald-500/20 p-3 rounded-full text-emerald-500">
            <Lock size={24} />
          </div>
          <p className="text-emerald-100/90 text-center sm:text-left">
            <strong className="text-emerald-400">Seguridad desde el dia uno:</strong> Los nuevos usuarios entran con contrasena temporal de un solo uso y deben cambiarla en su primer login.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
