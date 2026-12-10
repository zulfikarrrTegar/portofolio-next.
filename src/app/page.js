import Link from "next/link";
import Hero from "../components/Hero";
import FilterKeahlian from "../components/FilterKeahlian";
import { proyek } from "../data/proyek";

const skills = [
  { nama: "HTML", level: "Menengah" },
  { nama: "CSS", level: "Menengah" },
  { nama: "JavaScript", level: "Dasar" },
  { nama: "PHP", level: "Dasar" },
  { nama: "Git dan GitHub", level: "Dasar" },
  { nama: "Laravel", level: "Dasar" },
];

export default function Home() {
  const proyekTerbaru = proyek.slice(0, 3);

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
      <Hero
        nama="Zulfikar Tegar Firmansyah"
        tagline="Siswa SMK PGRI 3 Malang jurusan Rekayasa Perangkat Lunak (RPL) yang tertarik mempelajari pengembangan website dan teknologi."
      />

      <section className="mt-12">
        <h2 className="mb-6 text-2xl font-bold text-utama dark:text-sky-200">
          Keahlian
        </h2>

        <FilterKeahlian skills={skills} />
      </section>

      <section className="mt-12">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-utama dark:text-sky-200">
              Proyek Terbaru
            </h2>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Beberapa proyek yang sedang dan telah saya kerjakan.
            </p>
          </div>

          <Link
            href="/proyek"
            className="font-semibold text-aksen hover:underline dark:text-red-300"
          >
            Lihat Semua Proyek
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {proyekTerbaru.map((item) => (
            <article
              key={item.slug}
              className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
            >
              <span className="text-sm font-semibold text-aksen dark:text-red-300">
                {item.kategori}
              </span>

              <h3 className="mt-3 text-xl font-bold text-utama dark:text-sky-200">
                {item.judul}
              </h3>

              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                {item.minggu}
              </p>

              <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-300">
                {item.deskripsi}
              </p>

              <Link
                href={`/proyek/${item.slug}`}
                className="mt-6 inline-block font-semibold text-aksen hover:underline dark:text-red-300"
              >
                Lihat Detail
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
