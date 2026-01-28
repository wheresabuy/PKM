export default function StatCard({ title, value, note, highlight }) {
  return (
    <div
      className={`p-6 rounded-2xl shadow-md bg-white ${
        highlight ? "border-l-4 border-green-500" : ""
      }`}
    >
      <p className="text-sm text-slate-500">{title}</p>
      <h3 className="text-3xl font-bold text-slate-800 mt-2">
        {value}
      </h3>
      <p className="text-sm text-slate-400 mt-1">{note}</p>
    </div>
  );
}
