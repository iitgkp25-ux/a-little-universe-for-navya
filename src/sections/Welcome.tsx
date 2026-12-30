import { motion } from "framer-motion";
import { welcome } from "../data/personalContent";

export function Welcome() {
  return (
    <section id="welcome" className="grid min-h-svh place-items-center px-6 py-24">
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, delay: 1.2, ease: "easeOut" }}
        className="w-full max-w-5xl"
      >
        <h1 className="max-w-3xl text-[clamp(3rem,1.6rem+6.4vw,6.6rem)] leading-[1.02]">{welcome.title}</h1>
        <p className="mt-6 max-w-lg font-serif text-xl italic leading-snug text-blush sm:text-2xl">{welcome.subtitle}</p>
        <div className="mt-14 max-w-xl sm:ml-auto">
          <p className="text-lg leading-relaxed">{welcome.note}</p>
          <p className="mt-5 font-hand text-2xl text-champagne">{welcome.createdBy}</p>
        </div>
      </motion.div>
    </section>
  );
}
