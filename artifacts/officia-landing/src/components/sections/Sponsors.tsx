import { motion } from "framer-motion";

export default function Sponsors() {
  const sponsors = [
    { name: "VITIS", description: "Proveedor de insumos médicos de calidad." },
    { name: "COLGATE", description: "Líder en cuidado bucal y promoción de sonrisas saludables." },
    { name: "RX COSMEDENT", description: "Especialistas en soluciones odontológicas modernas (Centro de Diagnóstico Maxilofacial)." },
    { name: "RESOCENTRO", description: "Especialistas en imágenes y diagnósticos médicos de precisión (Centro Avanzado de Resonancia)." },
    { name: "ROE LABORATORIO CLÍNICO", description: "Laboratorio confiable con análisis clínicos de excelencia." }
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
    <section id="sponsors" className="py-24">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-primary mb-6">
            Aliados
          </h2>
          <p className="text-lg text-primary/70 leading-relaxed">
            Gracias al respaldo de nuestros aliados estratégicos, hacemos realidad este innovador modelo de coworking.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 mb-16"
        >
          {sponsors.map((sponsor, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass-card p-6 text-center flex flex-col items-center justify-center hover:-translate-y-2 transition-transform duration-300"
            >
              <h3 className="font-bold text-primary text-xl mb-3">{sponsor.name}</h3>
              <p className="text-sm text-primary/70">{sponsor.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-xl font-medium text-primary leading-relaxed italic">
            "Con su apoyo, garantizamos un entorno de vanguardia que beneficia tanto a los profesionales como a sus pacientes. Bienvenidos a Officia, donde la salud y la innovación se encuentran."
          </p>
        </motion.div>
      </div>
    </section>
  );
}
