
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { DoctorCard } from '../components/DoctorCard';

const ArrowLeftIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
);

export const DoctorsPage: React.FC = () => {
  const { clinicId } = useParams<{ clinicId: string }>();
  const { clinics, doctors } = useData();

  const clinic = clinics.find(c => c.id === clinicId);
  const doctorsInClinic = doctors.filter(d => d.clinicId === clinicId);

  if (!clinic) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center px-4">
        <div>
            <h1 className="text-2xl font-bold text-red-600 dark:text-red-400">Clinic Not Found</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-2">The clinic you are looking for does not exist.</p>
            <Link to="/" className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors">
              <ArrowLeftIcon />
              Back to Clinics
            </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-gray-900 dark:text-gray-100">
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 animate-fade-in-slow">
        <div className="mb-8">
            <Link to="/" className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:underline">
                <ArrowLeftIcon />
                Back to All Clinics
            </Link>
        </div>
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl text-gray-900 dark:text-white">
            Doctors at {clinic.name}
          </h1>
          <img src={clinic.imageUrl} alt={clinic.name} className="mt-6 w-full max-w-2xl mx-auto h-64 object-cover rounded-lg shadow-lg"/>
        </div>
        
        {doctorsInClinic.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {doctorsInClinic.map(doctor => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 px-6 bg-white dark:bg-slate-800 rounded-lg shadow-md">
            <p className="text-lg text-gray-500 dark:text-gray-400">No doctors are currently listed for this clinic.</p>
          </div>
        )}
      </main>
      <style>{`
        @keyframes fade-in-slow {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-slow {
          animation: fade-in-slow 1.2s ease-out forwards;
        }
      `}</style>
    </div>
  );
};
