import Clock from "./Jam";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-blue-700 text-white p-6 flex flex-col">
      {/* TOP */}
      <div>
        <h2 className="text-2xl font-bold mb-10">TeleMed</h2>

        <nav className="space-y-3">
          <div className="px-3 py-2 rounded-lg bg-white/20 font-semibold">
            Dashboard
          </div>
          <div className="px-3 py-2 rounded-lg hover:bg-white/10 cursor-pointer">
            Konsultasi
          </div>
          <div className="px-3 py-2 rounded-lg hover:bg-white/10 cursor-pointer">
            Riwayat
          </div>
        </nav>
      </div>

      {/* BOTTOM */}
      <div className="mt-auto pt-6 border-t border-white/20">
        <Clock />
      </div>
    </aside>
  );
}
