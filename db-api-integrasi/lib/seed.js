import clientPromise from './mongodb.js';

const jurusan = [
  { id_jurusan: 1, nama_jurusan: 'ADMINISTRASI NIAGA' },
  { id_jurusan: 2, nama_jurusan: 'AKUNTANSI' },
  { id_jurusan: 3, nama_jurusan: 'TEKNIK ELEKTRO' },
  { id_jurusan: 4, nama_jurusan: 'TEKNIK KIMIA' },
  { id_jurusan: 5, nama_jurusan: 'TEKNIK MESIN' },
  { id_jurusan: 6, nama_jurusan: 'TEKNIK SIPIL' },
];

const kelas = [
  { id_kelas: 1, nama_kelas: '1A-TKJ4' },
  { id_kelas: 2, nama_kelas: '1A-TMJ4' },
  { id_kelas: 3, nama_kelas: '1A-TMJ4/1B-TMJ4' },
  { id_kelas: 4, nama_kelas: '1A-TRM4-K' },
  { id_kelas: 5, nama_kelas: '1B-TKJ4' },
  { id_kelas: 6, nama_kelas: '1B-TMJ4' },
  { id_kelas: 7, nama_kelas: '1C-TKJ4' },
  { id_kelas: 8, nama_kelas: '1C-TMJ4' },
  { id_kelas: 9, nama_kelas: '1C-TMJ4/1D-TMJ4' },
  { id_kelas: 10, nama_kelas: '1D-TKJ4' },
  { id_kelas: 11, nama_kelas: '1D-TMJ4' },
  { id_kelas: 12, nama_kelas: '2A-TKJ4' },
  { id_kelas: 13, nama_kelas: '2A-TMJ4' },
  { id_kelas: 14, nama_kelas: '2A-TMJ4/2B-TMJ4/2C-TMJ4' },
  { id_kelas: 15, nama_kelas: '2B-TKJ4' },
  { id_kelas: 16, nama_kelas: '2B-TMJ4' },
  { id_kelas: 17, nama_kelas: '2C-TKJ4' },
  { id_kelas: 18, nama_kelas: '2C-TMJ4' },
  { id_kelas: 19, nama_kelas: '2D-TKJ4' },
  { id_kelas: 20, nama_kelas: '2D-TMJ4' },
  { id_kelas: 21, nama_kelas: '2D-TMJ4-K' },
  { id_kelas: 22, nama_kelas: '3A-TKJ4' },
  { id_kelas: 23, nama_kelas: '3A-TMJ4' },
  { id_kelas: 24, nama_kelas: '3A-TMJ4/3B-TMJ4' },
  { id_kelas: 25, nama_kelas: '3B-TKJ4' },
  { id_kelas: 26, nama_kelas: '3B-TMJ4' },
  { id_kelas: 27, nama_kelas: '3C-TMJ4' },
  { id_kelas: 28, nama_kelas: '3C-TMJ4-K' },
  { id_kelas: 29, nama_kelas: '4A-TKJ4' },
  { id_kelas: 30, nama_kelas: '4A-TMJ4' },
  { id_kelas: 31, nama_kelas: '4B-TKJ4' },
  { id_kelas: 32, nama_kelas: '4B-TMJ4' },
  { id_kelas: 33, nama_kelas: '4C-TKJ4' },
];

const mata_kuliah = [
  { id_mk: 1, nama_mk: 'Agama' },
  { id_mk: 2, nama_mk: 'Aljabar Linier' },
  { id_mk: 3, nama_mk: 'Bahasa Inggris Umum' },
  { id_mk: 4, nama_mk: 'Basis Data' },
  { id_mk: 5, nama_mk: 'Big Data' },
  { id_mk: 6, nama_mk: 'Cyber Security' },
  { id_mk: 7, nama_mk: 'Data Warehouse' },
  { id_mk: 8, nama_mk: 'Desain Multimedia' },
  { id_mk: 9, nama_mk: 'Desain UI dan UX' },
  { id_mk: 10, nama_mk: 'Desain Web' },
  { id_mk: 11, nama_mk: 'Ekstrakurikuler' },
  { id_mk: 12, nama_mk: 'Embedded System' },
  { id_mk: 13, nama_mk: 'Ilmu Komunikasi' },
  { id_mk: 14, nama_mk: 'Instrumentasi' },
  { id_mk: 15, nama_mk: 'Integrasi Data' },
  { id_mk: 16, nama_mk: 'Jaringan Komputer' },
  { id_mk: 17, nama_mk: 'Jaringan Wireless & Mobile' },
  { id_mk: 18, nama_mk: 'Kewarganegaraan' },
  { id_mk: 19, nama_mk: 'Kewirausahaan' },
  { id_mk: 20, nama_mk: 'Konsep Jaringan Komputer' },
  { id_mk: 21, nama_mk: 'Matematika Diskrit' },
  { id_mk: 22, nama_mk: 'Metode Penelitian' },
  { id_mk: 23, nama_mk: 'Metodologi Penelitian' },
  { id_mk: 24, nama_mk: 'Mobile Programming' },
  { id_mk: 25, nama_mk: 'Pancasila' },
  { id_mk: 26, nama_mk: 'Pembelajaran Mesin' },
  { id_mk: 27, nama_mk: 'Pemrograman Web' },
  { id_mk: 28, nama_mk: 'Pendidikan Kewarganegaraan' },
  { id_mk: 29, nama_mk: 'Penulisan Akademik' },
  { id_mk: 30, nama_mk: 'Penulisan Karya Ilmiah' },
  { id_mk: 31, nama_mk: 'Perangkat Elektronika' },
  { id_mk: 32, nama_mk: 'Praktikum Basis Data' },
  { id_mk: 33, nama_mk: 'Praktikum Desain dan Pengembangan Game' },
  { id_mk: 34, nama_mk: 'Praktikum Desain Multimedia' },
  { id_mk: 35, nama_mk: 'Praktikum Desain UI dan UX' },
  { id_mk: 36, nama_mk: 'Praktikum Desain Web' },
  { id_mk: 37, nama_mk: 'Praktikum Jaringan Komputer' },
  { id_mk: 38, nama_mk: 'Praktikum Sistem Digital' },
  { id_mk: 39, nama_mk: 'Praktikum Struktur Data' },
  { id_mk: 40, nama_mk: 'Probabilitas dan Statistika' },
  { id_mk: 41, nama_mk: 'Proyek Akhir' },
  { id_mk: 42, nama_mk: 'Proyek Software Engineering & IoT' },
  { id_mk: 43, nama_mk: 'Rekayasa Jaringan Komputer Lanjut' },
  { id_mk: 44, nama_mk: 'Rekayasa Perangkat Lunak' },
  { id_mk: 45, nama_mk: 'Routing dan Switching' },
  { id_mk: 46, nama_mk: 'Sinematografi' },
  { id_mk: 47, nama_mk: 'Sistem Digital' },
  { id_mk: 48, nama_mk: 'Skripsi' },
  { id_mk: 49, nama_mk: 'Struktur Data' },
  { id_mk: 50, nama_mk: 'Teknologi Virtualisasi dan Komputasi Awan' },
  { id_mk: 51, nama_mk: 'Virtualisasi dan Komputasi Awan' },
  { id_mk: 52, nama_mk: 'Vision' },
];

const ruangan = [
  { id_ruangan: 1, kode_ruangan: 'K1-CNAP-AD305', nama_ruangan: 'Lab Jaringan Komputer-TIK' },
  { id_ruangan: 2, kode_ruangan: 'K1-GS-A', nama_ruangan: 'Ruang GS Kampus 1' },
  { id_ruangan: 3, kode_ruangan: 'K1-GS-B', nama_ruangan: 'Ruang GS Kampus 1' },
  { id_ruangan: 4, kode_ruangan: 'K1-IoT-AD', nama_ruangan: 'Lab Internet of Things' },
  { id_ruangan: 5, kode_ruangan: 'K1-LabKom-AD1', nama_ruangan: 'Lab Komputer AD1' },
  { id_ruangan: 6, kode_ruangan: 'K1-LabKom-AD2', nama_ruangan: 'Lab Komputer AD2' },
  { id_ruangan: 7, kode_ruangan: 'K2-EL.Ruang Teater', nama_ruangan: 'Ruang Kelas Besar Teater' },
  { id_ruangan: 8, kode_ruangan: 'K2-EL2.108', nama_ruangan: 'Lab Jaringan Komputer Multimedia' },
  { id_ruangan: 9, kode_ruangan: 'K2-EL2.201', nama_ruangan: 'Lab Multimedia Cerdas-TIK' },
  { id_ruangan: 10, kode_ruangan: 'K2-EL2.202', nama_ruangan: 'Studio Sinematografi-TIK' },
  { id_ruangan: 11, kode_ruangan: 'K2-EL2.203', nama_ruangan: 'Lab Mikroprocessor' },
  { id_ruangan: 12, kode_ruangan: 'K2-EL2.208', nama_ruangan: 'Lab Multimedia dan Animasi-TIK' },
  { id_ruangan: 13, kode_ruangan: 'K2-EL2.208-D', nama_ruangan: 'Ruang Dosen TMJ' },
  { id_ruangan: 14, kode_ruangan: 'K2-EL3.106', nama_ruangan: 'Lab Teknologi dan Manajemen Siber' },
  { id_ruangan: 15, kode_ruangan: 'K2-EL3.107', nama_ruangan: 'Bengkel Komputer dan Jaringan' },
  { id_ruangan: 16, kode_ruangan: 'K2-EL3.209', nama_ruangan: 'Lab Pengembangan Perangkat Lunak' },
  { id_ruangan: 17, kode_ruangan: 'K2-EL3.210', nama_ruangan: 'Lab Sistem Informasi Cerdas' },
  { id_ruangan: 18, kode_ruangan: 'K2-EL3.308', nama_ruangan: 'Ruang Kelas K2GS308' },
  { id_ruangan: 19, kode_ruangan: 'K2-EL3.309', nama_ruangan: 'Ruang Kelas K2GS309' },
  { id_ruangan: 20, kode_ruangan: 'K2-JTE-EL3.207', nama_ruangan: 'Lab Komputer Jurusan Elektro Kampus 2' },
  { id_ruangan: 21, kode_ruangan: 'KoPS-TKJ', nama_ruangan: 'Koordinator Program Studi TKJ' },
  { id_ruangan: 22, kode_ruangan: 'KoPS-TMJ', nama_ruangan: 'Koordinator Program Studi TMJ' },
];

async function seed() {
  const client = await clientPromise;
  const db = client.db('db_api_integrasi');

  console.log('🌱 Seeding database...');

  await db.collection('dim_jurusan').deleteMany({});
  await db.collection('dim_jurusan').insertMany(jurusan);
  console.log(`✅ dim_jurusan: ${jurusan.length} data`);

  await db.collection('dim_kelas').deleteMany({});
  await db.collection('dim_kelas').insertMany(kelas);
  console.log(`✅ dim_kelas: ${kelas.length} data`);

  await db.collection('dim_mata_kuliah').deleteMany({});
  await db.collection('dim_mata_kuliah').insertMany(mata_kuliah);
  console.log(`✅ dim_mata_kuliah: ${mata_kuliah.length} data`);

  await db.collection('dim_ruangan').deleteMany({});
  await db.collection('dim_ruangan').insertMany(ruangan);
  console.log(`✅ dim_ruangan: ${ruangan.length} data`);

  console.log('🎉 Seeding selesai!');
  process.exit(0);
}

seed().catch(console.error);
