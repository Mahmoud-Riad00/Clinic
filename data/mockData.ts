import type { Clinic, Doctor } from '../types';

export const MOCK_CLINICS: Clinic[] = [
  { id: 'clinic-1', name: 'City Central Hospital', status: 'Available', imageUrl: 'https://images.unsplash.com/photo-1580281658223-9b93f18ae9ae?q=80&w=2070&auto=format&fit=crop' },
  { id: 'clinic-2', name: 'Sunnyvale Clinic', status: 'Available', imageUrl: 'https://images.unsplash.com/photo-1616597088498-72a43dfa8353?q=80&w=1931&auto=format&fit=crop' },
  { id: 'clinic-3', name: 'Precision Labs', status: 'Available', imageUrl: 'https://images.unsplash.com/photo-1581093450021-4a7360e9a1b8?q=80&w=2070&auto=format&fit=crop' },
  { id: 'clinic-4', name: 'Wellness Center', status: 'Available', imageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1932&auto=format&fit=crop' },
  { id: 'clinic-5', name: 'Old Town Medical', status: 'Not Available', imageUrl: 'https://images.unsplash.com/photo-1631217871002-885b5463f82e?q=80&w=1974&auto=format&fit=crop' },
];

export const MOCK_DOCTORS: Doctor[] = [
  { id: 'doc-1', name: 'Dr. Alice Johnson', specialty: 'Cardiology', clinicId: 'clinic-1', status: 'Available', photoUrl: 'https://images.unsplash.com/photo-1612943787399-53c8a0011b51?q=80&w=1974&auto=format&fit=crop' },
  { id: 'doc-2', name: 'Dr. Bob Williams', specialty: 'Neurology', clinicId: 'clinic-1', status: 'Not Available', photoUrl: 'https://images.unsplash.com/photo-1622902046580-2b47f47f5471?q=80&w=1964&auto=format=fit&crop' },
  { id: 'doc-3', name: 'Dr. Carol White', specialty: 'Pediatrics', clinicId: 'clinic-2', status: 'Available', photoUrl: 'https://images.unsplash.com/photo-1599045118108-bf9954418b76?q=80&w=1974&auto=format&fit=crop' },
  { id: 'doc-4', name: 'Dr. David Green', specialty: 'Dermatology', clinicId: 'clinic-2', status: 'Available', photoUrl: 'https://images.unsplash.com/photo-1605901287954-7935a82894a4?q=80&w=1974&auto=format&fit=crop' },
  { id: 'doc-5', name: 'Dr. Eve Black', specialty: 'Oncology', clinicId: 'clinic-4', status: 'Available', photoUrl: 'https://images.unsplash.com/photo-1623914872290-a7732a9a8f5c?q=80&w=1935&auto=format&fit=crop' },
  { id: 'doc-6', name: 'Dr. Frank Castle', specialty: 'General Practice', clinicId: 'clinic-4', status: 'Available', photoUrl: 'https://images.unsplash.com/photo-1632322384728-63459a7217c9?q=80&w=1974&auto=format&fit=crop' },
];