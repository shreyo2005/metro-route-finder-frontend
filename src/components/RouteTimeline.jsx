import { motion } from "framer-motion";

export default function RouteTimeline({ stations }) {
  return (
    <div className="mt-6">
      {stations?.map((station, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="flex items-center gap-4"
        >
          <div className="flex flex-col items-center">
            <div className="w-4 h-4 bg-cyan-400 rounded-full" />

            {index !== stations.length - 1 && (
              <div className="w-1 h-12 bg-cyan-400/40" />
            )}
          </div>

          <div className="bg-slate-800 border border-slate-700 px-5 py-3 rounded-xl w-full mb-4">
            {station}
          </div>
        </motion.div>
      ))}
    </div>
  );
}