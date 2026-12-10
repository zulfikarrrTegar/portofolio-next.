
import Link from "next/link";
import { notFound } from "next/navigation";
import { proyek } from "../../../data/proyek";

export default async function DetailProyek({ params }) {
  const { slug } = await params;

  const item = proyek.find((project) => project.slug === slug);

  if (!item) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
      <Link
        href="/proyek"
        className="font-medium text-aksen hover:underline dark:text-red-300"
      >
        â† Kembali ke Daftar Proyek
      </Link>

      <article className="mt-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800 md:p-10">
        <p className="font-semibold text-aksen dark:text-red-300">
          {item.kategori}
        </p>

        <h1 className="mt-3 text-3xl font-bold text-utama dark:text-sky-200">
          {item.judul}
        </h1>

        <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
          {item.minggu}
        </p>

        <div className="mt-8">
          <h2 className="text-xl font-bold text-utama dark:text-sky-200">
            Deskripsi Proyek
          </h2>

          <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-300">
            {item.deskripsi}
          </p>
        </div>

        <div className="mt-8">
          <h2 className="text-xl font-bold text-utama dark:text-sky-200">
            Fitur Proyek
          </h2>

          <ul className="mt-4 list-disc space-y-3 pl-6 text-gray-600 dark:text-gray-300">
            {item.fitur.map((fitur, index) => (
              <li key={index}>{fitur}</li>
            ))}
          </ul>
        </div>

        <div className="mt-10">
          <Link
            href="/proyek"
            className="inline-block rounded-lg bg-aksen px-5 py-3 font-semibold text-white transition hover:opacity-90"
          >
            Kembali ke Daftar Proyek
          </Link>
        </div>
      </article>
    </main>
  );
}

