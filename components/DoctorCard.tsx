import React from 'react';
import type { Doctor } from '../types';
import { StatusBadge } from './StatusBadge';

export const DoctorCard: React.FC<{ doctor: Doctor }> = ({ doctor }) => (
  <div className={`bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md border border-gray-200 dark:border-slate-700 flex items-center justify-between gap-4 animate-fade-in ${doctor.status === 'Not Available' ? 'opacity-60' : ''}`}>
    <div className="flex items-center gap-4">
      {doctor.photoUrl ? (
        <img src={doctor.photoUrl} alt={doctor.name} className="w-12 h-12 rounded-full object-cover" />
      ) : (
        <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center text-primary-600 dark:text-primary-300 font-bold text-xl">
          {doctor.name.charAt(3).toUpperCase()}
        </div>
      )}
      <div>
        <h4 className="font-bold text-gray-800 dark:text-gray-100">{doctor.name}</h4>
        <p className="text-sm text-primary-600 dark:text-primary-400">{doctor.specialty}</p>
      </div>
    </div>
    {doctor.status !== 'Available' && <StatusBadge status={doctor.status} />}
  </div>
);