
import React, { useState, useMemo, useRef } from 'react';
import { PlusIcon, TrashIcon, PrinterIcon } from '@heroicons/react/24/outline';
import { Student, ProgramInfo, Reporter, Tingkatan, StatusKehadiran, Jawatan } from './types';
import PDFTemplate from './components/PDFTemplate';

// Convert Google Drive link to direct display link
const LOGO_URL = "https://lh3.googleusercontent.com/d/1GW1fQoUcVKU3eZMjKn1o49lGsqmeGdY3";

const App: React.FC = () => {
  const [program, setProgram] = useState<ProgramInfo>({
    aktiviti: '',
    tarikh: '',
    tempat: '',
    peringkat: '',
    guru: '',
    keputusan: '',
    ulasan: ''
  });

  const [students, setStudents] = useState<Student[]>([
    { id: crypto.randomUUID(), name: '', tingkatan: Tingkatan.APONSOI_1, status: StatusKehadiran.HADIR }
  ]);

  const [reporter, setReporter] = useState<Reporter>({
    nama: '',
    jawatan: Jawatan.SETIAUSAHA
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const pdfRef = useRef<HTMLDivElement>(null);

  const stats = useMemo(() => {
    const total = students.length;
    const hadir = students.filter(s => s.status === StatusKehadiran.HADIR).length;
    const tidakHadir = total - hadir;
    const peratus = total > 0 ? Math.round((hadir / total) * 100) : 0;
    return { total, hadir, tidakHadir, peratus };
  }, [students]);

  const handleAddStudent = () => {
    setStudents([...students, { 
      id: crypto.randomUUID(), 
      name: '', 
      tingkatan: Tingkatan.APONSOI_1, 
      status: StatusKehadiran.HADIR 
    }]);
  };

  const handleRemoveStudent = (id: string) => {
    if (students.length > 1) {
      setStudents(students.filter(s => s.id !== id));
    }
  };

  const updateStudent = (id: string, updates: Partial<Student>) => {
    setStudents(students.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const generatePDF = async () => {
    if (!pdfRef.current) return;
    setIsGenerating(true);
    
    try {
      // Ensure the hidden PDF element is visible for capture
      const element = pdfRef.current;
      element.style.display = 'block';
      
      const canvas = await (window as any).html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff'
      });
      
      const imgData = canvas.toDataURL('image/png');
      const { jsPDF } = (window as any).jspdf;
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Laporan_Kehadiran_BSMM_${program.tarikh || '2026'}.pdf`);
      
      element.style.display = 'none';
    } catch (err) {
      console.error('Error generating PDF:', err);
      alert('Gagal menjana PDF. Sila cuba lagi.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Header Application UI */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm no-print">
        <div className="max-w-5xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center gap-4">
          <img 
            src={LOGO_URL} 
            alt="Logo SMK Tamparuli" 
            className="h-16 w-16 object-contain"
            onError={(e) => { e.currentTarget.src = "https://via.placeholder.com/64?text=SMKT"; }}
          />
          <div className="text-center md:text-left">
            <h1 className="text-xs md:text-sm font-bold text-gray-900 leading-tight">
              LAPORAN PELAPORAN AKTIVITI SUKAN DAN KO-KURIKULUM PUSAT TINGKATAN ENAM SMK TAMPARULI
            </h1>
            <h2 className="text-xs md:text-sm font-bold text-blue-800">BULAN SABIT MERAH MALAYSIA</h2>
            <p className="text-xs font-semibold text-gray-600">TAHUN 2026</p>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 mt-8 space-y-8 no-print">
        {/* Maklumat Program */}
        <section className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="text-lg font-bold mb-6 border-b pb-2 text-gray-800 uppercase tracking-wide">Maklumat Program</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700 uppercase">Nama Aktiviti</label>
              <input 
                type="text" 
                className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 bg-white" 
                value={program.aktiviti}
                onChange={e => setProgram({...program, aktiviti: e.target.value})}
                placeholder="Contoh: Mesyuarat Agung Tahunan"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700 uppercase">Tarikh</label>
              <input 
                type="date" 
                className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 bg-white" 
                value={program.tarikh}
                onChange={e => setProgram({...program, tarikh: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700 uppercase">Tempat</label>
              <input 
                type="text" 
                className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 bg-white" 
                value={program.tempat}
                onChange={e => setProgram({...program, tempat: e.target.value})}
                placeholder="Contoh: Dewan Perdana"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700 uppercase">Kelas / Peringkat</label>
              <input 
                type="text" 
                className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 bg-white" 
                value={program.peringkat}
                onChange={e => setProgram({...program, peringkat: e.target.value})}
                placeholder="Contoh: Pusat Tingkatan Enam"
              />
            </div>
            <div className="md:col-span-2 space-y-1">
              <label className="text-xs font-bold text-gray-700 uppercase">Senarai Guru Terlibat</label>
              <textarea 
                className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 bg-white h-20" 
                value={program.guru}
                onChange={e => setProgram({...program, guru: e.target.value})}
                placeholder="Senaraikan nama guru..."
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700 uppercase">Keputusan Penuh</label>
              <textarea 
                className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 bg-white h-20" 
                value={program.keputusan}
                onChange={e => setProgram({...program, keputusan: e.target.value})}
                placeholder="Isikan pencapaian jika ada..."
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700 uppercase">Ulasan / Catatan</label>
              <textarea 
                className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 bg-white h-20" 
                value={program.ulasan}
                onChange={e => setProgram({...program, ulasan: e.target.value})}
                placeholder="Tulis ulasan ringkas program..."
              />
            </div>
          </div>
        </section>

        {/* Senarai Pelajar */}
        <section className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-800 uppercase tracking-wide">Senarai Pelajar</h3>
            <button 
              onClick={handleAddStudent}
              className="flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded font-bold transition-colors shadow-sm text-sm"
            >
              <PlusIcon className="w-4 h-4" /> Tambah Pelajar
            </button>
          </div>
          
          <div className="overflow-x-auto border rounded">
            <table className="w-full text-left text-sm border-collapse">
              <thead className="bg-gray-100 text-gray-700 border-b">
                <tr>
                  <th className="px-4 py-3 font-bold w-12 text-center">Bil</th>
                  <th className="px-4 py-3 font-bold">Nama Pelajar</th>
                  <th className="px-4 py-3 font-bold">Tingkatan</th>
                  <th className="px-4 py-3 font-bold">Status Kehadiran</th>
                  <th className="px-4 py-3 font-bold w-12 text-center">Tindakan</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student, index) => (
                  <tr key={student.id} className="border-b hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-center text-gray-600 font-medium">{index + 1}</td>
                    <td className="px-4 py-3">
                      <input 
                        type="text" 
                        className="w-full bg-white border border-gray-300 rounded p-1.5 focus:border-blue-500 outline-none" 
                        value={student.name}
                        onChange={e => updateStudent(student.id, { name: e.target.value })}
                        placeholder="Nama penuh pelajar..."
                      />
                    </td>
                    <td className="px-4 py-3">
                      <select 
                        className="w-full bg-white border border-gray-300 rounded p-1.5 focus:border-blue-500 outline-none"
                        value={student.tingkatan}
                        onChange={e => updateStudent(student.id, { tingkatan: e.target.value as Tingkatan })}
                      >
                        {Object.values(Tingkatan).map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <select 
                        className={`w-full bg-white border border-gray-300 rounded p-1.5 focus:border-blue-500 outline-none font-bold ${student.status === StatusKehadiran.HADIR ? 'text-green-700' : 'text-red-600'}`}
                        value={student.status}
                        onChange={e => updateStudent(student.id, { status: e.target.value as StatusKehadiran })}
                      >
                        <option value={StatusKehadiran.HADIR}>Hadir</option>
                        <option value={StatusKehadiran.TIDAK_HADIR}>Tidak Hadir</option>
                      </select>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button 
                        onClick={() => handleRemoveStudent(student.id)}
                        className="text-red-500 hover:text-red-700 p-1.5 hover:bg-red-50 rounded-full transition-all"
                        title="Padam"
                      >
                        <TrashIcon className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Ringkasan & Info Pelapor */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Ringkasan Kehadiran */}
          <section className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm h-full">
            <h3 className="text-lg font-bold mb-6 text-gray-800 uppercase tracking-wide">Ringkasan Kehadiran</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg border">
                <p className="text-xs font-bold text-gray-500 uppercase">Jumlah Pelajar</p>
                <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                <p className="text-xs font-bold text-green-700 uppercase">Jumlah Hadir</p>
                <p className="text-3xl font-bold text-green-800">{stats.hadir}</p>
              </div>
              <div className="bg-red-50 p-4 rounded-lg border border-red-100">
                <p className="text-xs font-bold text-red-700 uppercase">Jumlah Tidak Hadir</p>
                <p className="text-3xl font-bold text-red-800">{stats.tidakHadir}</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                <p className="text-xs font-bold text-blue-700 uppercase">Peratus Kehadiran</p>
                <p className="text-3xl font-bold text-blue-800">{stats.peratus}%</p>
              </div>
            </div>
          </section>

          {/* Disediakan Oleh */}
          <section className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm h-full">
            <h3 className="text-lg font-bold mb-6 text-gray-800 uppercase tracking-wide">Maklumat Pelapor</h3>
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700 uppercase">Nama Penuh</label>
                <input 
                  type="text" 
                  className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 bg-white" 
                  value={reporter.nama}
                  onChange={e => setReporter({...reporter, nama: e.target.value})}
                  placeholder="Nama pelapor..."
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700 uppercase">Jawatan</label>
                <select 
                  className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 bg-white"
                  value={reporter.jawatan}
                  onChange={e => setReporter({...reporter, jawatan: e.target.value as Jawatan})}
                >
                  <option value={Jawatan.SETIAUSAHA}>Setiausaha</option>
                  <option value={Jawatan.PENOLONG_SETIAUSAHA}>Penolong Setiausaha</option>
                </select>
              </div>
            </div>
          </section>
        </div>

        {/* PDF Export Button */}
        <div className="flex justify-center pt-4">
          <button 
            onClick={generatePDF}
            disabled={isGenerating}
            className={`flex items-center gap-3 bg-blue-900 hover:bg-blue-950 text-white px-8 py-4 rounded-lg font-bold transition-all shadow-lg transform hover:scale-105 ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isGenerating ? (
              <span className="animate-pulse">Sedang Menjana PDF...</span>
            ) : (
              <>
                <PrinterIcon className="w-6 h-6" /> JANA LAPORAN (PDF)
              </>
            )}
          </button>
        </div>
      </main>

      {/* Hidden PDF Template Layer */}
      <div 
        ref={pdfRef} 
        style={{ display: 'none', width: '210mm', backgroundColor: 'white', position: 'absolute', left: '-10000px' }}
      >
        <PDFTemplate 
          program={program} 
          students={students} 
          stats={stats} 
          reporter={reporter} 
          logoUrl={LOGO_URL} 
        />
      </div>

      <footer className="mt-12 text-center text-gray-500 text-xs no-print">
        <p>© 2026 SMK Tamparuli - Pusat Tingkatan Enam. Hak Cipta Terpelihara.</p>
      </footer>
    </div>
  );
};

export default App;
