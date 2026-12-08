import Hero from "../components/Hero";
import SkillCard from "../components/SkillCard";
import Kartu from "../components/Kartu";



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

const skills = [
  { nama: "HTML", level: "Menengah" },
  { nama: "CSS", level: "Menengah" },
  { nama: "JavaScript", level: "Dasar" },
  { nama: "PHP", level: "Dasar" },
  { nama: "Git dan GitHub", level: "Dasar" },
  { nama: "Laravel", level: "Dasar" },
];

const jadwal = [
  { hari: "Senin", kegiatan: "Mempelajari HTML dan CSS" },
  { hari: "Selasa", kegiatan: "Latihan JavaScript" },
  { hari: "Rabu", kegiatan: "Mengerjakan project website" },
  { hari: "Kamis", kegiatan: "Belajar PHP dan database" },
  { hari: "Jumat", kegiatan: "Mempelajari Git dan GitHub" },
  { hari: "Sabtu", kegiatan: "Mengulang materi dan evaluasi" },
];

export default function Home() {
  return (
    <>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
        <Hero
          nama="Zulfikar Tegar Firmansyah"
          tagline="Siswa SMK PGRI 3 Malang jurusan Rekayasa Perangkat Lunak (RPL) yang tertarik mempelajari pengembangan website dan teknologi."
        />

        <div className="mt-10 grid gap-6">
          <Kartu judul="Tentang Saya">
            <p className="leading-relaxed text-gray-700">
              Saya merupakan siswa jurusan Rekayasa Perangkat Lunak (RPL) di
              SMK PGRI 3 Malang. Saya sedang mengembangkan kemampuan dalam
              membuat website, mempelajari pemrograman, dan membangun project
              sebagai bagian dari proses belajar.
            </p>
          </Kartu>

          <div className="grid gap-6 md:grid-cols-2">
            <Kartu judul="Hobi">
              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                {hobi.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Kartu>

            <Kartu judul="Cita-cita">
              <ol className="list-decimal space-y-2 pl-5 text-gray-700">
                {citaCita.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </Kartu>
          </div>

          <Kartu judul="Keahlian">
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {skills.map((skill) => (
                <SkillCard
                  key={skill.nama}
                  nama={skill.nama}
                  level={skill.level}
                />
              ))}
            </div>
          </Kartu>

          <Kartu judul="Jadwal Belajar">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-utama text-white">
                  <tr>
                    <th className="rounded-tl-lg px-4 py-3">Hari</th>
                    <th className="rounded-tr-lg px-4 py-3">Kegiatan</th>
                  </tr>
                </thead>
                <tbody>
                  {jadwal.map((item) => (
                    <tr key={item.hari} className="border-b border-gray-200">
                      <td className="px-4 py-3 font-medium">{item.hari}</td>
                      <td className="px-4 py-3">{item.kegiatan}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Kartu>
        </div>
      </main>
    </>
  );
}
