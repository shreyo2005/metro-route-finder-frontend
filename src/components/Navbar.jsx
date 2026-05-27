import { TrainFront } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex items-center justify-between px-8 py-5 border-b border-slate-800 backdrop-blur-lg"
    >
      <div className="flex items-center gap-3">
        <TrainFront className="text-cyan-400" size={34} />

        <h1 className="text-2xl font-bold tracking-wide">
          Metro Route Finder
        </h1>
      </div>

      <div className="text-slate-400 text-sm">
        Powered by Spring Boot
      </div>
    </motion.div>
  );
}