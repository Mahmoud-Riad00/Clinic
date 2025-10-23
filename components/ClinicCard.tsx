import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { Clinic } from '../types';
import { StatusBadge } from './StatusBadge';

export const ClinicCard: React.FC<{ clinic: Clinic }> = ({ clinic }) => {
  const navigate = useNavigate();
  const isUnavailable = clinic.status === 'Not Available';

  const handleClick = () => {
    if (!isUnavailable) {
      navigate(`/clinic/${clinic.id}`);
    }
  };
  
  return (
    <div
      onClick={handleClick}
      className={`group border rounded-lg transition-all duration-300 ease-in-out overflow-hidden ${
        isUnavailable 
        ? 'opacity-60 cursor-not-allowed' 
        : 'cursor-pointer bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 hover:shadow-xl hover:border-primary-400 dark:hover:border-primary-600 hover:-translate-y-2'
      }`}
    >
      <div className="overflow-hidden">
        <img 
          src={clinic.imageUrl} 
          alt={clinic.name} 
          className="w-full h-40 object-cover transition-transform duration-300 ease-in-out group-hover:scale-105" 
        />
      </div>
      <div className="p-4">
          <div className="flex items-start justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{clinic.name}</h3>
            {clinic.status !== 'Available' && <StatusBadge status={clinic.status} />}
          </div>
      </div>
    </div>
  );
};
