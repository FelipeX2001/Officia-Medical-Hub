import { motion } from "framer-motion";
import { Star, PiggyBank, Clock, Users, Users2, Bird, Laptop } from "lucide-react";

export default function WhyOfficia() {
  const cards = [
    {
      title: "Calidad",
      description: "Oficinas independientes disponibles sin burocracia, para que puedas concentrarte en la atención de tus pacientes.",
      icon: <Star className="w-8 h-8 text-accent" />,
      featured: false
    },
    {
      title: "Economía",
      description: "Reserva una oficina de acuerdo a tu demanda laboral (pago por uso).",
      icon: <PiggyBank className="w-8 h-8 text-accent" />,
      featured: false
    },
    {
      title: "Practicidad",
      description: "Olvídate de las facturas de luz, las cuotas de mantenimiento y la renta fija.",
      icon: <Clock className="w-8 h-8 text-accent" />,
      featured: false
    },
    {
      title: "Organización",
      description: "Cuenta con nuestro equipo de limpieza, recepción y secretaría.",
      icon: <Users className="w-8 h-8 text-accent" />,
      featured: false
    },
    {
      title: "Networking",
      description: "Accede a una red de profesionales de la salud en un mismo ambiente.",
      icon: <Users2 className="w-8 h-8 text-accent" />,
      featured: false
    },
    {
      title: "Libertad",
      description: "Programa tus citas según tu demanda laboral y estilo de vida.",
      icon: <Bird className="w-8 h-8 text-accent" />,
      featured: false
    },
    {
      title: "Tecnología incluida",
      description: "Software clínico, agenda, expedientes y dictado por IA sin costo adicional.",
      icon: <Laptop className="w-8 h-8 text-white" />,
      featured: true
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
    <section id="por-que-officia" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-primary mb-6">
            ¿Por qué alquilar tu consultorio en un coworking?
          </h2>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {cards.map((card, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`p-8 ${
                card.featured 
                  ? "bg-primary text-white border-primary shadow-xl rounded-2xl col-span-1 sm:col-span-2 lg:col-span-1 xl:col-span-2" 
                  : "glass-card text-primary"
              }`}
            >
              <div className={`mb-6 p-4 rounded-xl inline-block ${card.featured ? 'bg-white/10' : 'bg-primary/5'}`}>
                {card.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{card.title}</h3>
              <p className={card.featured ? "text-white/80" : "text-primary/70"}>
                {card.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
