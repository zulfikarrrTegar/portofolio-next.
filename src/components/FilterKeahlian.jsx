"use client";

import { useState } from "react";
import SkillCard from "./SkillCard";

export default function FilterKeahlian({ skills }) {
  const [levelTerpilih, setLevelTerpilih] = useState("Semua");

  const daftarLevel = ["Semua", "Dasar", "Menengah", "Mahir"];

  const hasil = skills.filter((skill) => {
    return levelTerpilih === "Semua" || skill.level === levelTerpilih;
  });

  return (
    <section>
      <div className="flex flex-wrap gap-3">
        {daftarLevel.map((level) => (
          <button
            key={level}
            type="button"
            onClick={() => setLevelTerpilih(level)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold ${
              levelTerpilih === level
                ? "border-aksen bg-aksen text-white"
                : "border-utama bg-white text-utama hover:bg-gray-100 dark:border-sky-200 dark:bg-gray-800 dark:text-gray-100"
            }`}
          >
            {level}
          </button>
        ))}
      </div>

      <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
        Menampilkan {hasil.length} keahlian
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {hasil.map((skill) => (
          <SkillCard
            key={skill.nama}
            nama={skill.nama}
            level={skill.level}
          />
        ))}
      </div>
    </section>
  );
}
