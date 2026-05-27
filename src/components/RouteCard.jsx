import { motion } from "framer-motion";
import RouteTimeline from "./RouteTimeline";
import { MapPinned, Route } from "lucide-react";

export default function RouteCard({ data }) {

  const stations = data.path || [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mt-10 bg-slate-900/70 border border-slate-700 rounded-3xl p-8 shadow-2xl backdrop-blur-xl"
    >

      <h2 className="text-3xl font-bold mb-8 text-cyan-400">
        Route Details
      </h2>

      <div className="grid md:grid-cols-2 gap-5">

        <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700">
          <div className="flex items-center gap-3 text-cyan-400">
            <MapPinned />
            <span>Total Distance</span>
          </div>

          <h3 className="text-2xl mt-3 font-bold">
            {data.totalDistance} km
          </h3>
        </div>

        <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700">
          <div className="flex items-center gap-3 text-pink-400">
            <Route />
            <span>Total Stops</span>
          </div>

          <h3 className="text-2xl mt-3 font-bold">
            {stations.length}
          </h3>
        </div>

      </div>

      <RouteTimeline stations={stations} />

    </motion.div>
  );
}