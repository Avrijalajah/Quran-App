import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function DetailPage() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(`https://equran.id/api/v2/surat/${id}`)
      .then((res) => res.json())
      .then((res) => setData(res.data));
  }, [id]);

  if (!data) return <p className="text-center mt-20">Loading...</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <Link to="/">← Kembali</Link>

      <h1 className="text-3xl font-bold mt-6">
        {data.namaLatin}
      </h1>

      {data.ayat.map((a) => (
        <div key={a.nomorAyat} className="mt-6 border-b pb-4">
          <p className="text-right text-2xl" dir="rtl">
            {a.teksArab}
          </p>
          <p className="text-yellow-400">{a.teksLatin}</p>
          <p className="text-gray-400">{a.teksIndonesia}</p>
        </div>
      ))}
    </div>
  );
}