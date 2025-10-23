export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  clinicId: string;
  status: 'Available' | 'Not Available';
  photoUrl?: string;
}

export interface Clinic {
  id: string;
  name: string;
  status: 'Available' | 'Not Available';
  imageUrl: string;
}

export type Theme = 'light' | 'dark';