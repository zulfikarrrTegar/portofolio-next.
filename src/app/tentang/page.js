import Kartu from "../../components/Kartu";

const hobi = [
  "Mempelajari teknologi dan pemrograman",
  "Mencoba hal baru di bidang digital",
  "Mengerjakan project website",
];

const citaCita = [
  "Menjadi web developer yang kompeten",
  "Mengembangkan aplikasi yang bermanfaat",
  "Terus meningkatkan kemampuan di bidang teknologi",
];

const jadwal = [
  { hari: "Senin", waktu: "16.00 - 17.00", kegiatan: "Mempelajari HTML dan CSS" },
  { hari: "Selasa", waktu: "16.00 - 17.00", kegiatan: "Latihan JavaScript" },
  { hari: "Rabu", waktu: "16.00 - 17.00", kegiatan: "Mengerjakan project website" },
  { hari: "Kamis", waktu: "16.00 - 17.00", kegiatan: "Belajar PHP dan database" },
  { hari: "Jumat", waktu: "16.00 - 17.00", kegiatan: "Mempelajari Git dan GitHub" },
  { hari: "Sabtu", waktu: "09.00 - 10.00", kegiatan: "Mengulang materi dan evaluasi" },
];

export default function Tentang() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
      <h1 className="mb-8 text-3xl font-bold text-utama dark:text-sky-200 md:text-4xl">
        Tentang Saya
      </h1>

      <div className="grid gap-6">
        <Kartu judul="Perkenalan">
          <p className="leading-relaxed text-gray-700 dark:text-gray-300">
            Saya merupakan siswa jurusan Rekayasa Perangkat Lunak (RPL) di
            SMK PGRI 3 Malang. Saya sedang mengembangkan kemampuan dalam
            membuat website, mempelajari pemrograman, dan membangun project
            sebagai bagian dari proses belajar.
          </p>
        </Kartu>

        <div className="grid gap-6 md:grid-cols-2">
          <Kartu judul="Hobi">
            <ul className="list-disc space-y-2 pl-5 text-gray-700 dark:text-gray-300">
              {hobi.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Kartu>

          <Kartu judul="Cita-cita">
            <ol className="list-decimal space-y-2 pl-5 text-gray-700 dark:text-gray-300">
              {citaCita.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </Kartu>
        </div>

        <Kartu judul="Jadwal Belajar">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-utama text-white">
                <tr>
                  <th className="px-4 py-3">Hari</th>
                  <th className="px-4 py-3">Waktu</th>
                  <th className="px-4 py-3">Kegiatan</th>
                </tr>
              </thead>

              <tbody>
                {jadwal.map((item) => (
                  <tr
                    key={item.hari}
                    className="border-b border-gray-200 dark:border-gray-700"
                  >
                    <td className="px-4 py-3 font-medium">{item.hari}</td>
                    <td className="whitespace-nowrap px-4 py-3">{item.waktu}</td>
                    <td className="px-4 py-3">{item.kegiatan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Kartu>
      </div>
    </main>
  );
}
