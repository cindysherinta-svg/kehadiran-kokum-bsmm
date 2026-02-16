
import React from 'react';
import { ProgramInfo, Student, Reporter } from '../types';

interface PDFTemplateProps {
  program: ProgramInfo;
  students: Student[];
  stats: { total: number; hadir: number; tidakHadir: number; peratus: number };
  reporter: Reporter;
  logoUrl: string;
}

const PDFTemplate: React.FC<PDFTemplateProps> = ({ program, students, stats, reporter, logoUrl }) => {
  const today = new Date().toLocaleDateString('ms-MY', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="p-[20mm] text-black font-serif bg-white">
      {/* Official Header */}
      <div className="flex items-center gap-6 border-b-2 border-black pb-4 mb-6">
        <img 
          src={logoUrl} 
          alt="Logo" 
          className="h-24 w-24 object-contain"
          onError={(e) => { e.currentTarget.src = "https://via.placeholder.com/96?text=LOGO"; }}
        />
        <div className="flex-1 text-center">
          <h1 className="text-lg font-bold leading-tight">
            LAPORAN PELAPORAN AKTIVITI SUKAN DAN KO-KURIKULUM<br />
            PUSAT TINGKATAN ENAM SMK TAMPARULI
          </h1>
          <h2 className="text-xl font-bold mt-1 text-blue-900">BULAN SABIT MERAH MALAYSIA</h2>
          <p className="text-md font-bold mt-1">TAHUN 2026</p>
        </div>
      </div>

      {/* Section 1: Program Info */}
      <div className="mb-6">
        <h3 className="font-bold border-b border-black text-sm mb-3">1. MAKLUMAT AKTIVITI</h3>
        <table className="w-full text-sm">
          <tbody>
            <tr>
              <td className="w-1/3 py-1 font-bold">Nama Aktiviti</td>
              <td className="w-4">:</td>
              <td className="py-1 uppercase">{program.aktiviti || '-'}</td>
            </tr>
            <tr>
              <td className="py-1 font-bold">Tarikh</td>
              <td>:</td>
              <td className="py-1">{program.tarikh || '-'}</td>
            </tr>
            <tr>
              <td className="py-1 font-bold">Tempat</td>
              <td>:</td>
              <td className="py-1 uppercase">{program.tempat || '-'}</td>
            </tr>
            <tr>
              <td className="py-1 font-bold">Peringkat / Kumpulan</td>
              <td>:</td>
              <td className="py-1 uppercase">{program.peringkat || '-'}</td>
            </tr>
            <tr>
              <td className="py-1 font-bold">Guru Penasihat / Terlibat</td>
              <td>:</td>
              <td className="py-1">{program.guru || '-'}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Section 2: Results & Remarks */}
      <div className="mb-6">
        <h3 className="font-bold border-b border-black text-sm mb-3">2. KEPUTUSAN DAN ULASAN</h3>
        <div className="text-sm space-y-4">
          <div>
            <p className="font-bold">Keputusan Penuh:</p>
            <div className="border border-gray-400 p-2 min-h-[40px]">
              {program.keputusan || 'Tiada keputusan khusus.'}
            </div>
          </div>
          <div>
            <p className="font-bold">Ulasan / Catatan:</p>
            <div className="border border-gray-400 p-2 min-h-[40px]">
              {program.ulasan || 'Program berjalan dengan lancar.'}
            </div>
          </div>
        </div>
      </div>

      {/* Section 3: Attendance Table */}
      <div className="mb-6">
        <h3 className="font-bold border-b border-black text-sm mb-3">3. SENARAI KEHADIRAN PELAJAR</h3>
        <table className="w-full text-sm border-collapse border border-black">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-black px-2 py-1 w-10">Bil</th>
              <th className="border border-black px-2 py-1 text-left">Nama Pelajar</th>
              <th className="border border-black px-2 py-1 w-24">Tingkatan</th>
              <th className="border border-black px-2 py-1 w-24">Status</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s, i) => (
              <tr key={s.id}>
                <td className="border border-black px-2 py-1 text-center">{i + 1}</td>
                <td className="border border-black px-2 py-1 uppercase">{s.name || '-'}</td>
                <td className="border border-black px-2 py-1 text-center">{s.tingkatan}</td>
                <td className="border border-black px-2 py-1 text-center font-bold">{s.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Attendance Summary Row */}
      <div className="mb-10 grid grid-cols-4 gap-2 text-xs font-bold text-center">
        <div className="border border-black p-1">Jumlah: {stats.total}</div>
        <div className="border border-black p-1">Hadir: {stats.hadir}</div>
        <div className="border border-black p-1">Tidak Hadir: {stats.tidakHadir}</div>
        <div className="border border-black p-1">Peratus: {stats.peratus}%</div>
      </div>

      {/* Signature Section */}
      <div className="mt-16 flex justify-between">
        <div className="w-1/2">
          <p className="font-bold text-sm mb-16 uppercase">Disediakan oleh,</p>
          <div className="border-t border-black w-4/5 pt-1">
            <p className="font-bold text-sm uppercase">{reporter.nama || '________________________'}</p>
            <p className="text-xs uppercase">{reporter.jawatan}</p>
            <p className="text-xs">Tarikh: {today}</p>
          </div>
        </div>
        <div className="w-1/2 flex flex-col items-end">
          <div className="w-4/5">
            <p className="font-bold text-sm mb-16 uppercase">Disahkan oleh,</p>
            <div className="border-t border-black w-full pt-1">
              <p className="font-bold text-sm">________________________</p>
              <p className="text-xs uppercase">PENYELARAS KO-KURIKULUM T6</p>
              <p className="text-xs">Tarikh: </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 text-[10px] text-gray-500 italic text-right">
        * Dokumen ini dijana secara digital pada {today}.
      </div>
    </div>
  );
};

export default PDFTemplate;
