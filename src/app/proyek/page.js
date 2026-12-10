
import FilterProyek from "../../components/FilterProyek";
import { proyek } from "../../data/proyek";

export default function DaftarProyek() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
      <h1 className="text-3xl font-bold text-utama dark:text-sky-200">
        Proyek Saya
      </h1>

      <p className="mt-3 text-gray-600 dark:text-gray-400">
        Berikut beberapa proyek yang telah saya kerjakan.
      </p>

      <FilterProyek proyek={proyek} />
    </main>
  );
}

