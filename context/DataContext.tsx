import React, { createContext, useState, useContext, ReactNode, Dispatch, SetStateAction } from 'react';
import type { Clinic, Doctor } from '../types';
import { MOCK_CLINICS, MOCK_DOCTORS } from '../data/mockData';

interface DataContextType {
  clinics: Clinic[];
  doctors: Doctor[];
  setClinics: Dispatch<SetStateAction<Clinic[]>>;
  setDoctors: Dispatch<SetStateAction<Doctor[]>>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [clinics, setClinics] = useState<Clinic[]>(() => JSON.parse(JSON.stringify(MOCK_CLINICS)));
  const [doctors, setDoctors] = useState<Doctor[]>(() => JSON.parse(JSON.stringify(MOCK_DOCTORS)));

  return (
    <DataContext.Provider value={{ clinics, doctors, setClinics, setDoctors }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = (): DataContextType => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};