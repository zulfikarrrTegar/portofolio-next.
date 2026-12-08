
import Link from "next/link";
import proyek from "../../data/proyek";

export default function DaftarProyek() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
      <h1 className="text-3xl font-bold text-utama">
        Proyek Saya
      </h1>

      <p className="mt-3 text-gray-600">
        Berikut beberapa proyek yang telah saya kerjakan.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {proyek.map((item) => (
          <article
            key={item.slug}
            className="rounded-xl border bg-white p-6 shadow-sm"
          >
            <p className="font-medium text-red-700">
              {item.kategori}
            </p>

            <h2 className="mt-3 text-xl font-bold text-utama">
              {item.nama}
            </h2>

            <p className="mt-3 text-gray-600">
              {item.deskripsi}
            </p>

            <Link
              href={`/proyek/${item.slug}`}
              className="mt-5 inline-block font-semibold text-red-700 hover:underline"
            >
              Lihat Detail →
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
