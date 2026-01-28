import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import StatCard from "./StatCard";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN WORKSPACE */}
      <main className="flex-1 p-8">
        {/* CONTENT GRID */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          
          {/* LEFT: MAIN CONTENT */}
          <div className="xl:col-span-3 space-y-8">
            {/* TOPBAR */}
            <Topbar />

            {/* STAT CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatCard
                title="Massa Otot"
                value="24kg"
                note="Konsultasi rutin"
              />
              <StatCard
                title="Progress Kesehatan"
                value="+32%"
                note="14 hari terakhir"
                highlight
              />
              <StatCard
                title="Daya Penekuk"
                value="100"
                note="Bulan ini"
              />
            </div>

            {/* PROGRESS CARD */}
            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">
                Perkembangan Kondisi
              </h3>

              <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500 transition-all"
                  style={{ width: "72%" }}
                />
              </div>

              <p className="mt-3 text-sm text-slate-500">
                Stabil →{" "}
                <span className="text-green-600 font-medium">
                  Membaik
                </span>
              </p>
            </div>
          </div>

          {/* RIGHT: SIDE PANEL */}
          <aside className="space-y-6">
            {/* QUICK INFO */}
            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h4 className="text-sm font-semibold text-slate-600 mb-3">
                Status Hari Ini
              </h4>

              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">
                  Kondisi
                </span>
                <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-700">
                  Stabil
                </span>
              </div>
            </div>

            {/* ACTIVITY */}
            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h4 className="text-sm font-semibold text-slate-600 mb-3">
                Aktivitas Terakhir
              </h4>

              <ul className="space-y-3 text-sm text-slate-500">
                <li>🩺 Konsultasi dengan dokter</li>
                <li>💊 Update obat harian</li>
                <li>📊 Cek progress kesehatan</li>
              </ul>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
