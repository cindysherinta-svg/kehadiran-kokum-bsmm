
export enum Tingkatan {
  APONSOI_1 = 'Aponsoi 1',
  ALANTAS_1 = 'Alantas 1',
  ABAGOS_1 = 'Abagos 1',
  ABAAL_1 = 'Abaal 1',
  APARU_1 = 'Aparu 1',
  APONSOI_2 = 'Aponsoi 2',
  ALANTAS_2 = 'Alantas 2',
  ABAGOS_2 = 'Abagos 2',
  ABAAL_2 = 'Abaal 2',
  APARU_2 = 'Aparu 2'
}

export enum StatusKehadiran {
  HADIR = 'Hadir',
  TIDAK_HADIR = 'Tidak Hadir'
}

export enum Jawatan {
  PENOLONG_SETIAUSAHA = 'Penolong Setiausaha',
  SETIAUSAHA = 'Setiausaha'
}

export interface Student {
  id: string;
  name: string;
  tingkatan: Tingkatan;
  status: StatusKehadiran;
}

export interface ProgramInfo {
  aktiviti: string;
  tarikh: string;
  tempat: string;
  peringkat: string;
  guru: string;
  keputusan: string;
  ulasan: string;
}

export interface Reporter {
  nama: string;
  jawatan: Jawatan;
}
