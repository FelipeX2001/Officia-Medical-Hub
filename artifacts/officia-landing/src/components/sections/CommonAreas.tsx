import { motion } from "framer-motion";
import { 
  Coffee, 
  Armchair, 
  ShoppingBag, 
  SprayCan, 
  Lock, 
  Users, 
  Car, 
  Camera, 
  Sofa,
  Bath,
  Laptop,
  Sun
} from "lucide-react";

export default function CommonAreas() {
  const areas = [
    { title: "Area de recepcion", icon: <Armchair className="w-8 h-8 text-accent" /> },
    { title: "Sala de espera amplia y moderna", icon: <Sofa className="w-8 h-8 text-accent" /> },
    { title: "Stand para venta de productos", icon: <ShoppingBag className="w-8 h-8 text-accent" /> },
    { title: "Area de cafeteria", description: "(microondas, frigobar)", icon: <Coffee className="w-8 h-8 text-accent" /> },
    { title: "Area de esterilizacion", description: "(autoclave 23L, lavadora ultrasonica)", icon: <SprayCan className="w-8 h-8 text-accent" /> },
    { title: "Area de lockers", icon: <Lock className="w-8 h-8 text-accent" /> },
    { title: "Sala de reuniones y capacitaciones", icon: <Users className="w-8 h-8 text-accent" /> },
    { title: "Estacionamiento para doctores", icon: <Car className="w-8 h-8 text-accent" /> },
    { title: "Espacios instagrameables", icon: <Camera className="w-8 h-8 text-accent" /> },
    { title: "SS.HH. y vestuarios", icon: <Bath className="w-8 h-8 text-accent" /> },
    { title: "Area de cowork y estudio", icon: <Laptop className="w-8 h-8 text-accent" /> },
    { title: "Lounge y terraza exterior", icon: <Sun className="w-8 h-8 text-accent" /> }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.4 } }
  };

  return (
    <section id="areas" className="py-24 bg-primary text-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Areas Comunes
          </h2>
          <p className="text-white/70 text-lg">
            Doce espacios disenados para que trabajes comodo, productivo y siempre bien acompanado.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
        >
          {areas.map((area, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="dark-glass-card p-6 flex flex-col items-center justify-center text-center aspect-square hover:bg-white/10 transition-colors group"
            >
              <div className="bg-white/5 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                {area.icon}
              </div>
              <h4 className="font-semibold text-white/90 px-2 text-sm md:text-base">{area.title}</h4>
              {area.description && (
                <p className="text-xs text-white/50 mt-2">{area.description}</p>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
