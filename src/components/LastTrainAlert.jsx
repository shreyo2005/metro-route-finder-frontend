export default function LastTrainAlert({ alert }) {

  if (!alert) return null;

  return (

    <div
      className={`mt-8 rounded-2xl p-5 border ${
        alert.warning
          ? "bg-red-500/10 border-red-500"
          : "bg-green-500/10 border-green-500"
      }`}
    >

      <div
        className={`text-xl font-bold ${
          alert.warning
            ? "text-red-400"
            : "text-green-400"
        }`}
      >
        {alert.warning
          ? "Last Train Warning"
          : "Metro Status"}
      </div>

      <div
        className={`mt-2 ${
          alert.warning
            ? "text-red-200"
            : "text-green-200"
        }`}
      >
        {alert.message}
      </div>

      {alert.lastTrainTime && (

        <div className="mt-2 text-slate-300">
          Last Train: {alert.lastTrainTime}
        </div>

      )}

      {alert.warning && (

        <div className="mt-2 text-red-300">
          {alert.minutesRemaining} mins remaining
        </div>

      )}

    </div>

  );
}