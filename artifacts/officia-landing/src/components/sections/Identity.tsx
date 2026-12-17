import { motion } from "framer-motion";

export default function Identity() {
  return (
    <section id="identidad" className="py-24 bg-transparent">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass-panel p-10 md:p-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6 relative inline-block">
              Identidad
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-accent rounded-full"></span>
            </h2>
            <p className="text-primary/80 leading-relaxed text-lg">
              Primer coworking del norte del país con espacios médicos y odontológicos. Aquí encontrarás varios espacios de trabajo en un solo lugar, atención de profesionales de la salud, networking, salas de capacitación y reuniones, cursos y entrenamientos; todo integrado en una plataforma digital propia que organiza agendas, pacientes y expedientes.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="glass-panel p-10 md:p-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6 relative inline-block">
              Filosofia
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-accent rounded-full"></span>
            </h2>
            <p className="text-primary/80 leading-relaxed text-lg">
              Consultorios independientes con infraestructura moderna y segura, diseñados para el crecimiento profesional. Ofrecemos espacios hechos a medida para profesionales de la salud, con entornos funcionales y acogedores donde se prioriza la excelencia diaria, sin preocupaciones administrativas ni tecnológicas.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
