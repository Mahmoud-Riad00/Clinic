import React from 'react';
import type { Clinic, Doctor } from '../types';

type Status = Clinic['status'] | Doctor['status'];

export const StatusBadge: React.FC<{ status: Status }> = ({ status }) => {
  const statusStyles: Record<string, string> = {
    Available: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    'Not Available': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
  };
  const statusText: Record<string, string> = {
    Available: 'Available',
    pending: 'Pending',
    'Not Available': 'Not Available',
  };
  return (
    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusStyles[status]}`}>
      {statusText[status]}
    </span>
  );
};