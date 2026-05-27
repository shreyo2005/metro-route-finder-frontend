import { useState } from "react";

import Navbar from "../components/Navbar";
import BackgroundGlow from "../components/BackgroundGlow";
import LoadingSpinner from "../components/LoadingSpinner";

import RoutePath from "../components/RoutePath";
import FareComparison from "../components/FareComparison";
import LastTrainAlert from "../components/LastTrainAlert";

import { fetchRoute } from "../api/metroApi";

export default function Home() {

  const [from, setFrom] = useState("");

  const [to, setTo] = useState("");

  const [routeData, setRouteData] = useState(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const handleSearch = async () => {

    if (!from || !to) {

      setError("Please enter both stations");

      return;
    }

    try {

      setLoading(true);

      setError("");

      const data = await fetchRoute(from, to);

      console.log("BACKEND RESPONSE:", data);

      setRouteData(data);

    }
    catch (err) {

      console.error(err);

      setError("Unable to fetch route");

    }
    finally {

      setLoading(false);

    }
  };

  return (

    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden">

      <BackgroundGlow />

      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-14 relative z-10">

        <div className="text-center mb-14">

          <h1 className="text-6xl font-black bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Namma Metro Navigator
          </h1>

          <p className="text-slate-400 mt-5 text-lg">
            Smart Bangalore Metro Navigation
          </p>

        </div>

        <div className="bg-slate-900/70 border border-slate-700 rounded-3xl p-8 backdrop-blur-xl shadow-2xl">

          <div className="grid md:grid-cols-2 gap-5">

            <input
              type="text"
              placeholder="Enter Source Station"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="bg-slate-800 border border-slate-700 p-4 rounded-xl outline-none focus:border-cyan-400"
            />

            <input
              type="text"
              placeholder="Enter Destination Station"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="bg-slate-800 border border-slate-700 p-4 rounded-xl outline-none focus:border-cyan-400"
            />

          </div>

          <button
            onClick={handleSearch}
            className="w-full mt-6 bg-gradient-to-r from-cyan-500 to-purple-600 py-4 rounded-xl font-semibold hover:scale-[1.02] transition-all"
          >
            Find Route
          </button>

        </div>

        {error && (

          <div className="mt-6 bg-red-500/10 border border-red-500 text-red-300 p-4 rounded-2xl">
            {error}
          </div>

        )}

        {loading && <LoadingSpinner />}

        {routeData && (

          <>

            <LastTrainAlert
              alert={routeData.lastTrainAlert}
            />

<RoutePath
  stations={routeData.stations}
  hasInterchange={routeData.hasInterchange}
  interchangeAt={routeData.interchangeAt}
  totalStops={routeData.totalStops}
/>
            <FareComparison
              data={routeData.fareComparison}
            />

          </>

        )}

      </div>

    </div>

  );
}