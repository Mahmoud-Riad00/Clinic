import React from 'react';
import { useData } from '../context/DataContext';
import { ClinicCard } from '../components/ClinicCard';

export const HomePage: React.FC = () => {
  const { clinics } = useData();
  
  return (
    <div className="min-h-screen text-gray-900 dark:text-gray-100">
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 animate-fade-in-slow">
        <div className="relative text-center mb-20 py-16 px-6 rounded-2xl overflow-hidden hero-bg">
          <div className="relative z-10">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl animated-gradient-text">
              Find Your Clinic
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-200 sm:text-xl md:mt-6 md:text-2xl">
              Browse our network of trusted clinics and find the specialist you need.
            </p>
          </div>
        </div>

        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Trusted Care, Exceptional Service</h2>
            <p className="mt-2 text-lg text-gray-500 dark:text-gray-400">Explore our curated list of top-tier medical facilities.</p>
        </div>

        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {clinics.map(clinic => (
                <ClinicCard
                  key={clinic.id}
                  clinic={clinic}
                />
              ))}
            </div>
          </div>
      </main>
      <style>{`
        @keyframes fade-in-slow {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-slow {
          animation: fade-in-slow 1.2s ease-out forwards;
        }

        .hero-bg {
          background: linear-gradient(-45deg, #1d4ed8, #3b82f6, #1e3a8a, #2563eb);
          background-size: 400% 400%;
          animation: gradient-animation 15s ease infinite;
        }
        
        .dark .hero-bg {
          background: linear-gradient(-45deg, #172554, #1e40af, #1e3a8a, #1d4ed8);
          background-size: 400% 400%;
          animation: gradient-animation 15s ease infinite;
        }

        @keyframes gradient-animation {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        .animated-gradient-text {
          background: linear-gradient(to right, #ffffff, #dbeafe, #ffffff);
          background-size: 200% auto;
          color: #000;
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shine 5s linear infinite;
        }

        @keyframes shine {
          to {
            background-position: 200% center;
          }
        }
      `}</style>
    </div>
  );
};
