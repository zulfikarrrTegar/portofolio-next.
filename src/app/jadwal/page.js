const jadwal = [
  { hari: "Senin", waktu: "16.00 - 17.00", kegiatan: "Belajar HTML" },
  { hari: "Selasa", waktu: "16.00 - 17.00", kegiatan: "Belajar CSS" },
  { hari: "Rabu", waktu: "16.00 - 17.00", kegiatan: "Latihan JavaScript" },
  { hari: "Kamis", waktu: "16.00 - 17.00", kegiatan: "Mengerjakan latihan web" },
  { hari: "Jumat", waktu: "16.00 - 17.00", kegiatan: "Mengulang materi" },
  { hari: "Sabtu", waktu: "09.00 - 10.00", kegiatan: "Praktik membuat website" },
  { hari: "Minggu", waktu: "09.00 - 10.00", kegiatan: "Evaluasi hasil belajar" },
];

export default function JadwalPage() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
      <h1 className="text-3xl font-bold text-utama dark:text-sky-200">
        Jadwal Belajar Mingguan
      </h1>

      <p className="mt-3 text-gray-600 dark:text-gray-300">
        Berikut adalah jadwal kegiatan belajar saya selama satu minggu.
      </p>

      <div className="mt-8 overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700">
        <table className="w-full border-collapse text-left">
          <caption className="p-4 text-lg font-semibold text-utama dark:text-sky-200">
            Tabel Jadwal Belajar
          </caption>

          <thead className="bg-utama text-white">
            <tr>
              <th className="p-4">Hari</th>
              <th className="p-4">Waktu</th>
              <th className="p-4">Kegiatan</th>
            </tr>
          </thead>

          <tbody>
            {jadwal.map((item) => (
              <tr
                key={item.hari}
                className="border-t border-gray-200 dark:border-gray-700"
              >
                <td className="p-4">{item.hari}</td>
                <td className="whitespace-nowrap p-4">{item.waktu}</td>
                <td className="p-4">{item.kegiatan}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
