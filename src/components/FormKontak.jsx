
"use client";

import { useState } from "react";

export default function FormKontak() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [hp, setHp] = useState("");
  const [keperluan, setKeperluan] = useState("");
  const [pesan, setPesan] = useState("");

  const [error, setError] = useState({});
  const [berhasil, setBerhasil] = useState(false);

  const kelasInput =
    "mt-2 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 p-3 text-gray-800 dark:text-gray-100";

  function handleSubmit(e) {
    e.preventDefault();

    const errorBaru = {};

    if (!nama.trim()) {
      errorBaru.nama = "Nama wajib diisi.";
    }

    if (!email.trim()) {
      errorBaru.email = "Email wajib diisi.";
    } else if (!email.includes("@")) {
      errorBaru.email =
        "Email harus memuat tanda @, contoh nama@gmail.com.";
    }

    if (hp.length < 10) {
      errorBaru.hp = "Nomor HP minimal 10 angka.";
    }

    if (keperluan === "") {
      errorBaru.keperluan = "Pilih salah satu keperluan.";
    }

    if (pesan.trim().length < 10) {
      errorBaru.pesan = "Pesan minimal 10 karakter.";
    }

    setError(errorBaru);
    setBerhasil(Object.keys(errorBaru).length === 0);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="nama" className="block font-semibold text-gray-800 dark:text-gray-100">
          Nama
        </label>
        <input
          id="nama"
          name="nama"
          type="text"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          className={kelasInput}
          placeholder="Masukkan nama"
        />
        {error.nama && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-300">
            {error.nama}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="block font-semibold text-gray-800 dark:text-gray-100">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={kelasInput}
          placeholder="nama@gmail.com"
        />
        {error.email && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-300">
            {error.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="hp" className="block font-semibold text-gray-800 dark:text-gray-100">
          Nomor HP
        </label>
        <input
          id="hp"
          name="hp"
          type="tel"
          value={hp}
          onChange={(e) => setHp(e.target.value)}
          className={kelasInput}
          placeholder="Masukkan nomor HP"
        />
        {error.hp && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-300">
            {error.hp}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="keperluan" className="block font-semibold text-gray-800 dark:text-gray-100">
          Keperluan
        </label>
        <select
          id="keperluan"
          name="keperluan"
          value={keperluan}
          onChange={(e) => setKeperluan(e.target.value)}
          className={kelasInput}
        >
          <option value="">-- Pilih keperluan --</option>
          <option value="bertanya">Bertanya</option>
          <option value="kerja-sama">Kerja sama proyek</option>
          <option value="lainnya">Lainnya</option>
        </select>
        {error.keperluan && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-300">
            {error.keperluan}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="pesan" className="block font-semibold text-gray-800 dark:text-gray-100">
          Pesan
        </label>
        <textarea
          id="pesan"
          name="pesan"
          rows="5"
          value={pesan}
          onChange={(e) => setPesan(e.target.value)}
          className={kelasInput}
          placeholder="Tulis pesan minimal 10 karakter..."
        />
        {error.pesan && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-300">
            {error.pesan}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="rounded-lg bg-red-700 px-6 py-3 font-semibold text-white hover:bg-red-800"
      >
        Kirim Pesan
      </button>

      {berhasil && (
        <p className="rounded-lg bg-green-100 p-3 text-green-800 dark:bg-green-900 dark:text-green-100">
          Terima kasih, {nama}! Pesanmu sudah lolos pemeriksaan.
        </p>
      )}
    </form>
  );
}
