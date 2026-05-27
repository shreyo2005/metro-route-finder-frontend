export default function RoutePath({
  stations,
  hasInterchange,
  interchangeAt,
  totalStops,
}) {

  return (

    <div className="mt-10">

      <div className="flex items-center justify-between mb-6">

        <h2 className="text-2xl font-bold text-cyan-400">
          Route Path
        </h2>

        <div className="bg-cyan-500/10 border border-cyan-500 px-4 py-2 rounded-xl text-cyan-300">
          {totalStops} Stops
        </div>

      </div>

      <div className="flex flex-col gap-0">

        {stations.map((station, index) => {

          const isInterchange =
            hasInterchange &&
            station === interchangeAt;

          return (

            <div
              key={index}
              className="flex items-start gap-4"
            >

              <div className="flex flex-col items-center">

                <div
                  className={`w-5 h-5 rounded-full mt-1 ${
                    isInterchange
                      ? "bg-pink-500 shadow-lg shadow-pink-500/50"
                      : "bg-cyan-400"
                  }`}
                />

                {index !== stations.length - 1 && (
                  <div className="w-1 h-16 bg-cyan-400/30" />
                )}

              </div>

              <div
                className={`mb-8 px-5 py-4 rounded-2xl border w-full ${
                  isInterchange
                    ? "bg-pink-500/10 border-pink-500"
                    : "bg-slate-800 border-slate-700"
                }`}
              >

                <div className="font-semibold text-lg">
                  {station}
                </div>

                {isInterchange && (
                  <div className="text-pink-400 text-sm mt-1">
                    Interchange Station
                  </div>
                )}

              </div>

            </div>

          );
        })}

      </div>

    </div>

  );
}