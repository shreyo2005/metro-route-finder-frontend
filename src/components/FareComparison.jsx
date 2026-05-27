export default function FareComparison({ data }) {

  const cards = [
    {
      title: "Metro",
      fare: data.metroFare,
      time: data.metroTimeMinutes,
      highlight: true,
    },
    {
      title: "Auto",
      fare: data.estimatedAutoFare,
      time: data.autoTimeMinutes,
    },
    {
      title: "Cab",
      fare: data.estimatedCabFare,
      time: data.cabTimeMinutes,
    },
  ];

  return (

    <div className="mt-10">

      <h2 className="text-2xl font-bold mb-6 text-cyan-400">
        Fare Comparison
      </h2>

      <div className="grid md:grid-cols-3 gap-5">

        {cards.map((card) => (

          <div
            key={card.title}
            className={`p-6 rounded-3xl border ${
              card.highlight
                ? "bg-cyan-500/10 border-cyan-400"
                : "bg-slate-800 border-slate-700"
            }`}
          >

            <h3 className="text-2xl font-bold">
              {card.title}
            </h3>

            <div className="mt-5 text-4xl font-black">
              ₹{card.fare}
            </div>

            <div className="mt-3 text-slate-400">
              {card.time} mins
            </div>

          </div>

        ))}

      </div>

      <div className="mt-6 bg-green-500/10 border border-green-500 rounded-2xl p-5 text-green-300">
        {data.recommendation}
      </div>

    </div>

  );
}