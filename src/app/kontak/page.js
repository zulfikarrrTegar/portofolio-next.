
import FormKontak from "../../components/FormKontak";

export default function Kontak() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
      <h1 className="text-3xl font-bold text-utama dark:text-sky-200 md:text-4xl">
        Hubungi Saya
      </h1>

      <p className="mt-3 text-lg text-gray-700 dark:text-gray-300">
        Silakan isi formulir berikut jika ingin menghubungi saya.
      </p>

      <div className="mt-8 max-w-2xl rounded-xl border bg-white dark:bg-gray-800 p-6 shadow-sm">
        <FormKontak />
      </div>
    </main>
  );
}
