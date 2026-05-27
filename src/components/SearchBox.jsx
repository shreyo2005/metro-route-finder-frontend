import { motion } from "framer-motion";
import { ArrowUpDown } from "lucide-react";

export default function SearchBox({
  source,
  destination,
  setSource,
  setDestination,
  onSearch,
}) {

  const swapStations = () => {

    const temp = source;

    setSource(destination);

    setDestination(temp);
  };

  return (

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-slate-900/70 border border-slate-700 rounded-3xl p-8 backdrop-blur-xl shadow-2xl"
    >

      <div className="grid md:grid-cols-2 gap-5">

        <input
          type="text"
          placeholder="Source Station"
          value={source}
          onChange={(e) => setSource(e.target.value)}
          className="bg-slate-800 border border-slate-700 p-4 rounded-xl outline-none focus:border-cyan-400"
        />

        <input
          type="text"
          placeholder="Destination Station"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="bg-slate-800 border border-slate-700 p-4 rounded-xl outline-none focus:border-cyan-400"
        />

      </div>

      <div className="flex justify-center mt-5">

        <button
          type="button"
          onClick={swapStations}
          className="bg-slate-800 hover:bg-slate-700 transition-all p-3 rounded-full"
        >
          <ArrowUpDown />
        </button>

      </div>

      <button
        type="button"
        onClick={onSearch}
        className="w-full mt-6 bg-gradient-to-r from-cyan-500 to-purple-600 py-4 rounded-xl font-semibold hover:scale-[1.02] transition-all duration-300 shadow-lg"
      >
        Find Route
      </button>

    </motion.div>

  );
}