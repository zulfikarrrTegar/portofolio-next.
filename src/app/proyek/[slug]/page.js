
import Link from "next/link";
import { notFound } from "next/navigation";
import proyek from "../../../data/proyek";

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
        className="font-medium text-red-700 hover:underline"
      >
        ← Kembali ke Proyek
      </Link>

      <section className="mt-8 rounded-xl border bg-white p-6 shadow-sm md:p-10">
        <p className="font-medium text-red-700">
          {item.kategori}
        </p>

        <h1 className="mt-3 text-3xl font-bold text-utama">
          {item.nama}
        </h1>

        <p className="mt-5 leading-relaxed text-gray-700">
          {item.detail}
        </p>

        <h2 className="mt-8 text-xl font-bold">
          Teknologi yang Digunakan
        </h2>

        <div className="mt-4 flex flex-wrap gap-2">
          {item.teknologi.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-gray-100 px-4 py-2 text-sm"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>
    </main>
  );
}
