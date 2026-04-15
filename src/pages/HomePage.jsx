import { useEffect, useState } from "react";
import SurahCard from "../Components/SurahCard";

export default function HomePage() {
  const [surahs, setSurahs] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://equran.id/api/v2/surat")
      .then((res) => res.json())
      .then((data) => setSurahs(data.data));
  }, []);

  const filtered = surahs.filter((s) =>
    s.namaLatin.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen relative overflow-hidden">

      {/* background glow */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-blue-500/20 blur-[150px]" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-500/20 blur-[150px]" />

      <div className="relative p-6 md:p-12 max-w-7xl mx-auto">

        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">Quran App</h1>

          <input
            placeholder="Cari nama surat..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full max-w-xl mx-auto p-4 rounded-xl bg-white/5 border border-white/10 text-center outline-none focus:border-yellow-500"
          />

          <div className="flex justify-center gap-6 mt-6 text-sm text-gray-400">
            <span>📖 114 Surat</span>
            <span>📜 6236 Ayat</span>
            <span>⭐ 30 Juz</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((s) => (
            <SurahCard key={s.nomor} surah={s} />
          ))}
        </div>

      </div>
    </div>
  );
}