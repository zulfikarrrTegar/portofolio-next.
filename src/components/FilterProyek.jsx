
"use client";

import { useState } from "react";
import ProyekCard from "./ProyekCard";

export default function FilterProyek({ proyek }) {
  const [kategori, setKategori] = useState("Semua");
  const [kata, setKata] = useState("");

  const daftarKategori = [
    "Semua",
    "HTML",
    "CSS",
    "JavaScript",
    "Next.js",
  ];

  const kataKecil = kata.toLowerCase().trim();

  const hasil = proyek.filter((item) => {
    const cocokKategori =
      kategori === "Semua" || item.kategori === kategori;

    const cocokJudul = item.judul
      .toLowerCase()
      .includes(kataKecil);

    const cocokDeskripsi = item.deskripsi
      .toLowerCase()
      .includes(kataKecil);

    return cocokKategori && (cocokJudul || cocokDeskripsi);
  });

  return (
    <section>
      <div className="mt-6 flex flex-wrap gap-3">
        {daftarKategori.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setKategori(item)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold ${
              kategori === item
                ? "border-aksen bg-aksen text-white"
                : "border-utama bg-white text-utama hover:bg-gray-100 dark:border-sky-200 dark:bg-gray-800 dark:text-gray-100"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mt-6">
        <label htmlFor="cari" className="block font-semibold">
          Cari proyek
        </label>

        <input
          id="cari"
          type="text"
          value={kata}
          onChange={(e) => setKata(e.target.value)}
          placeholder="Cari nama atau deskripsi proyek..."
          className="mt-2 w-full rounded-lg border border-gray-300 bg-white p-3 dark:border-gray-600 dark:bg-gray-800 md:w-96"
        />

        {kata !== "" && (
          <button
            type="button"
            onClick={() => setKata("")}
            className="mt-2 block text-sm font-semibold text-aksen hover:underline dark:text-red-300"
          >
            Hapus pencarian
          </button>
        )}
      </div>

      <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
        Menampilkan {hasil.length} dari {proyek.length} proyek
      </p>

      {hasil.length === 0 && (
        <p className="mt-6 rounded-xl border border-dashed border-gray-300 p-6 text-center text-gray-600 dark:border-gray-700 dark:text-gray-400">
          Belum ada proyek yang cocok.
        </p>
      )}

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {hasil.map((item) => (
          <ProyekCard key={item.slug} proyek={item} />
        ))}
      </div>
    </section>
  );
}
