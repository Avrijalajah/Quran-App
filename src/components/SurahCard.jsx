import { Link } from "react-router-dom";

export default function SurahCard({ surah }) {
  return (
    <Link to={`/surah/${surah.nomor}`}>
      <div className="group bg-white/5 border border-white/10 p-6 rounded-2xl 
      hover:border-yellow-500/40 hover:shadow-lg hover:shadow-yellow-500/20 
      hover:-translate-y-1 transition-all duration-300">

        <div className="flex justify-between">

          <div>
            <h3 className="text-lg font-semibold">
              {surah.namaLatin}
            </h3>

            <p className="text-xs text-gray-400">
              {surah.arti}
            </p>

            <div className="flex gap-2 mt-3 text-[10px] text-gray-400">
              <span className="bg-white/10 px-2 py-1 rounded">
                {surah.tempatTurun}
              </span>
              <span className="bg-white/10 px-2 py-1 rounded">
                {surah.jumlahAyat}
              </span>
            </div>
          </div>

          <div className="text-right">
            <p className="text-2xl text-green-400 group-hover:text-yellow-400">
              {surah.nama}
            </p>
            <p className="text-xs text-gray-500 mt-2">
              {surah.nomor}
            </p>
          </div>

        </div>
      </div>
    </Link>
  );
}