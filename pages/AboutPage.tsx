
import React from 'react';

const TargetIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6.75 6.75 0 0 0 0-13.5a6.75 6.75 0 0 0 0 13.5ZM12 12.75a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
  </svg>
);

const EyeIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639l4.368-7.032a1.012 1.012 0 0 1 1.638-.01l.22.352a1.012 1.012 0 0 1 0 .638l-4.368 7.032a1.012 1.012 0 0 1-1.638.01l-.22-.352Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6.75 6.75 0 0 1 0-13.5 6.75 6.75 0 0 1 0 13.5Z" />
  </svg>
);


const HeartIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
  </svg>
);

const CheckCircleIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
  </svg>
);


export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 text-gray-900 dark:text-gray-100 animate-fade-in">
      <div className="max-w-4xl mx-auto">
        <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-gray-900 dark:text-white">
                About ClinicDir
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500 dark:text-gray-400">
                Your trusted partner in navigating the world of healthcare.
            </p>
        </div>

        <div className="mt-16 bg-white dark:bg-slate-800 p-8 rounded-lg shadow-lg prose prose-lg dark:prose-invert max-w-none">
            <p>
                Welcome to ClinicDir, a revolutionary platform designed to bridge the gap between patients and quality healthcare providers. Our mission is to simplify the process of finding the best clinics and doctors, making healthcare more accessible, transparent, and patient-centric.
            </p>
        </div>

        <div className="mt-16">
            <div className="grid md:grid-cols-3 gap-12 text-center">
                <div className="flex flex-col items-center">
                    <div className="flex-shrink-0">
                        <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary-500 text-white">
                            <TargetIcon className="h-6 w-6" />
                        </div>
                    </div>
                    <div className="mt-4">
                        <h3 className="text-lg leading-6 font-bold text-gray-900 dark:text-white">Our Mission</h3>
                        <p className="mt-2 text-base text-gray-500 dark:text-gray-400">
                            To empower patients with comprehensive, reliable information to make confident healthcare decisions for themselves and their loved ones.
                        </p>
                    </div>
                </div>
                <div className="flex flex-col items-center">
                    <div className="flex-shrink-0">
                        <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary-500 text-white">
                            <EyeIcon className="h-6 w-6" />
                        </div>
                    </div>
                    <div className="mt-4">
                        <h3 className="text-lg leading-6 font-bold text-gray-900 dark:text-white">Our Vision</h3>
                        <p className="mt-2 text-base text-gray-500 dark:text-gray-400">
                           To create a future where finding trusted medical care is as simple as a click, fostering a healthier, more informed global community.
                        </p>
                    </div>
                </div>
                <div className="flex flex-col items-center">
                    <div className="flex-shrink-0">
                        <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary-500 text-white">
                            <HeartIcon className="h-6 w-6" />
                        </div>
                    </div>
                    <div className="mt-4">
                        <h3 className="text-lg leading-6 font-bold text-gray-900 dark:text-white">Our Values</h3>
                        <p className="mt-2 text-base text-gray-500 dark:text-gray-400">
                            We are guided by principles of trust, integrity, and a deep-seated commitment to patient well-being in everything we do.
                        </p>
                    </div>
                </div>
            </div>
        </div>

        <div className="mt-20">
          <h2 className="text-3xl font-extrabold text-center text-gray-900 dark:text-white">Why Choose Us?</h2>
          <div className="mt-10 max-w-3xl mx-auto space-y-8">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <CheckCircleIcon className="h-6 w-6 text-green-500" />
              </div>
              <div className="ml-4">
                <h4 className="text-lg leading-6 font-bold text-gray-900 dark:text-white">Verified Listings</h4>
                <p className="mt-1 text-base text-gray-500 dark:text-gray-400">
                  We meticulously vet every clinic and doctor in our directory to ensure they meet our high standards of quality, professionalism, and patient care.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <CheckCircleIcon className="h-6 w-6 text-green-500" />
              </div>
              <div className="ml-4">
                <h4 className="text-lg leading-6 font-bold text-gray-900 dark:text-white">User-Friendly Interface</h4>
                <p className="mt-1 text-base text-gray-500 dark:text-gray-400">
                  Our platform is designed to be intuitive and easy to navigate, allowing you to find the information you need quickly and without hassle.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <CheckCircleIcon className="h-6 w-6 text-green-500" />
              </div>
              <div className="ml-4">
                <h4 className="text-lg leading-6 font-bold text-gray-900 dark:text-white">Comprehensive Profiles</h4>
                <p className="mt-1 text-base text-gray-500 dark:text-gray-400">
                  Get detailed information about each clinic and doctor, including specialties, availability, and more, to help you make an informed decision.
                </p>
              </div>
            </div>
          </div>
        </div>
        
      </div>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};
