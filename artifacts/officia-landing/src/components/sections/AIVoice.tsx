import { motion } from "framer-motion";
import { Mic, FileText, CheckCircle2, User, Stethoscope, Database, Save, Sparkles } from "lucide-react";

export default function AIVoice() {
  return (
    <section id="ia" className="py-24 bg-primary text-white overflow-hidden relative">
      {/* Decorative gradient orb for tech feel */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-accent/20 text-accent px-4 py-2 rounded-full text-sm font-semibold mb-6 border border-accent/30">
            <Sparkles size={16} /> Inteligencia Artificial
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Dicta. La IA hace el resto.
          </h2>
          <p className="text-xl text-white/70">
            Officia incorpora dos flujos de voz completamente seguros (procesados en servidor, sin exponer claves).
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Left Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="dark-glass-card p-8 md:p-10 border-t-4 border-t-accent"
          >
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <FileText className="text-accent" />
              Historia clinica por voz
            </h3>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/20 text-accent flex items-center justify-center font-bold">1</div>
                <div>
                  <h4 className="font-semibold text-lg flex items-center gap-2 mb-1">Pulsa el microfono y dicta la consulta <Mic size={16} className="text-white/50" /></h4>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/20 text-accent flex items-center justify-center font-bold">2</div>
                <div>
                  <h4 className="font-semibold text-lg mb-1">La IA transcribe en espanol</h4>
                  <p className="text-white/60">Con diarizacion (separa hablantes).</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/20 text-accent flex items-center justify-center font-bold">3</div>
                <div>
                  <h4 className="font-semibold text-lg mb-1">Estructuracion automatica</h4>
                  <p className="text-white/60">El sistema estructura la nota en Transcripcion Literal y Anamnesis.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/20 text-accent flex items-center justify-center font-bold">4</div>
                <div>
                  <h4 className="font-semibold text-lg mb-1 flex items-center gap-2">Tu revisas y guardas. Listo. <CheckCircle2 size={16} className="text-emerald-500" /></h4>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* Right Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="dark-glass-card p-8 md:p-10 border-t-4 border-t-sky-500"
          >
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <Stethoscope className="text-sky-500" />
              Odontograma por voz
            </h3>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-sky-500/20 text-sky-500 flex items-center justify-center font-bold">1</div>
                <div>
                  <h4 className="font-semibold text-lg mb-1">Dicta los hallazgos</h4>
                  <p className="text-white/60">Menciona pieza, superficie y diagnostico.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-sky-500/20 text-sky-500 flex items-center justify-center font-bold">2</div>
                <div>
                  <h4 className="font-semibold text-lg mb-1">Conversion inteligente</h4>
                  <p className="text-white/60">La IA convierte tu voz en acciones validadas contra el catalogo de la clinica.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-sky-500/20 text-sky-500 flex items-center justify-center font-bold">3</div>
                <div>
                  <h4 className="font-semibold text-lg mb-1">Revision y guardado</h4>
                  <p className="text-white/60">Revisas las acciones propuestas, las aplicas en el odontograma y decides cuando guardar.</p>
                </div>
              </li>
            </ul>
            
            <div className="mt-10 p-5 bg-sky-500/10 border border-sky-500/20 rounded-xl">
              <p className="text-sm font-medium text-sky-200">
                <strong className="text-sky-400">Innovacion clave:</strong> el odontograma por voz aprende del catalogo real de la clinica, no de un generico de internet.
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-sm text-white/40 max-w-4xl mx-auto flex items-center justify-center gap-2">
            <Database size={14} /> ElevenLabs Scribe (speech-to-text) + Deepseek (estructuracion con LLM). Todo procesado en servidor — tus datos clinicos jamas salen sin proteccion.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
