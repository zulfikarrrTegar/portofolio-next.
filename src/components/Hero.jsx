import Image from "next/image";

export default function Hero({ nama, tagline }) {
  return (
    <section className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
      <Image
       src="/foto-profil.png.jpeg"
        alt={`Foto profil ${nama}`}
        width={180}
        height={180}
        loading="eager"
        className="rounded-full border-4 border-aksen object-cover"
      />
      <div>
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-aksen dark:text-red-300">
          Portofolio Pribadi
        </p>
        <h1 className="text-3xl font-bold text-utama dark:text-sky-200 md:text-5xl">
          Halo, saya {nama}!
        </h1>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-gray-700 dark:text-gray-300">
          {tagline}
        </p>
      </div>
    </section>
  );
}
