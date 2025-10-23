import React, { useState, useMemo, FormEvent, useEffect } from 'react';
import type { Clinic, Doctor } from '../types';
import { useData } from '../context/DataContext';
import { StatusBadge } from '../components/StatusBadge';

type ClinicStatus = Clinic['status'];
type DoctorStatus = Doctor['status'];

export const AdminDashboard: React.FC = () => {
  const { 
    clinics: globalClinics, 
    doctors: globalDoctors, 
    setClinics: setGlobalClinics, 
    setDoctors: setGlobalDoctors 
  } = useData();

  // Local draft state for the admin dashboard
  const [clinics, setClinics] = useState<Clinic[]>(() => JSON.parse(JSON.stringify(globalClinics)));
  const [doctors, setDoctors] = useState<Doctor[]>(() => JSON.parse(JSON.stringify(globalDoctors)));
  
  const [isClinicModalOpen, setClinicModalOpen] = useState(false);
  const [editingClinic, setEditingClinic] = useState<Clinic | null>(null);
  const [isDoctorModalOpen, setDoctorModalOpen] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null);

  // Sync with global state if it changes externally
  useEffect(() => {
    setClinics(JSON.parse(JSON.stringify(globalClinics)));
    setDoctors(JSON.parse(JSON.stringify(globalDoctors)));
  }, [globalClinics, globalDoctors]);

  const isDirty = useMemo(() => {
    return JSON.stringify(clinics) !== JSON.stringify(globalClinics) ||
           JSON.stringify(doctors) !== JSON.stringify(globalDoctors);
  }, [clinics, doctors, globalClinics, globalDoctors]);

  const handleSaveChanges = () => {
    setGlobalClinics(clinics);
    setGlobalDoctors(doctors);
    alert('Changes have been saved!');
  };

  const handleDiscardChanges = () => {
    setClinics(JSON.parse(JSON.stringify(globalClinics)));
    setDoctors(JSON.parse(JSON.stringify(globalDoctors)));
  };

  const clinicNameMap = useMemo(() => 
    clinics.reduce((acc, clinic) => {
      acc[clinic.id] = clinic.name;
      return acc;
    }, {} as Record<string, string>), 
  [clinics]);

  const handleOpenClinicModal = (clinic: Clinic | null = null) => {
    setEditingClinic(clinic);
    setClinicModalOpen(true);
  };

  const handleOpenDoctorModal = (doctor: Doctor | null = null) => {
    setEditingDoctor(doctor);
    setDoctorModalOpen(true);
  };

  const handleCloseModals = () => {
    setClinicModalOpen(false);
    setEditingClinic(null);
    setDoctorModalOpen(false);
    setEditingDoctor(null);
  };
  
  const handleSaveClinic = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const clinicData = Object.fromEntries(formData.entries()) as Omit<Clinic, 'id'>;

    let updatedClinics;
    if (editingClinic) {
      updatedClinics = clinics.map(c => c.id === editingClinic.id ? { ...editingClinic, ...clinicData } : c);
    } else {
      const newClinic: Clinic = { ...clinicData, id: `clinic-${Date.now()}`};
      updatedClinics = [newClinic, ...clinics];
    }
    setClinics(updatedClinics);
    handleCloseModals();
  };

  const handleSaveDoctor = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const doctorData = Object.fromEntries(formData.entries()) as Omit<Doctor, 'id'>;
    
    if (!doctorData.photoUrl) {
      doctorData.photoUrl = 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png';
    }

    let updatedDoctors;
    if (editingDoctor) {
      updatedDoctors = doctors.map(d => d.id === editingDoctor.id ? { ...editingDoctor, ...doctorData } : d);
    } else {
      const newDoctor: Doctor = { ...doctorData, id: `doc-${Date.now()}`};
      updatedDoctors = [newDoctor, ...doctors];
    }
    setDoctors(updatedDoctors);
    handleCloseModals();
  };
  
  const handleDeleteClinic = (): void => {
    if (!editingClinic) return;
    if (!window.confirm(`Are you sure you want to delete ${editingClinic.name}? This will also remove all associated doctors.`)) return;

    const id = editingClinic.id;

    // Operate directly on global state for immediate deletion.
    // This also discards any pending draft changes.
    setGlobalClinics((prevClinics) => prevClinics.filter((c) => c.id !== id));
    setGlobalDoctors((prevDoctors) => prevDoctors.filter((d) => d.clinicId !== id));

    handleCloseModals();
  };

  const handleDeleteDoctor = (): void => {
    if (!editingDoctor) return;
    if (!window.confirm(`Are you sure you want to delete ${editingDoctor.name}?`)) return;

    const id = editingDoctor.id;
    
    // Operate directly on global state for immediate deletion.
    setGlobalDoctors((prevDoctors) => prevDoctors.filter((d) => d.id !== id));

    handleCloseModals();
  };


  const handleUpdateClinicStatus = (id: string, status: ClinicStatus) => {
    setClinics(clinics.map(c => c.id === id ? { ...c, status } : c));
  }

  const handleUpdateDoctorStatus = (id: string, status: DoctorStatus) => {
    setDoctors(doctors.map(d => d.id === id ? { ...d, status } : d));
  }

  const renderClinicActions = (clinic: Clinic) => {
    switch(clinic.status) {
      case 'Available':
        return <button onClick={() => handleUpdateClinicStatus(clinic.id, 'Not Available')} className="text-yellow-600 hover:text-yellow-900 dark:text-yellow-400 dark:hover:text-yellow-300">Set Not Available</button>;
      case 'Not Available':
        return <button onClick={() => handleUpdateClinicStatus(clinic.id, 'Available')} className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300">Set Available</button>;
      default:
        return null;
    }
  }

  const renderDoctorActions = (doctor: Doctor) => {
    switch(doctor.status) {
      case 'Available':
        return <button onClick={() => handleUpdateDoctorStatus(doctor.id, 'Not Available')} className="text-yellow-600 hover:text-yellow-900 dark:text-yellow-400 dark:hover:text-yellow-300">Set Not Available</button>;
      case 'Not Available':
        return <button onClick={() => handleUpdateDoctorStatus(doctor.id, 'Available')} className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300">Set Available</button>;
      default:
        return null;
    }
  }

  return (
    <>
      <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 text-gray-900 dark:text-gray-100">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-extrabold text-center mb-4 text-gray-900 dark:text-white">Admin Dashboard</h1>

          {isDirty && (
            <div className="sticky top-20 z-40 bg-primary-100 dark:bg-primary-900/80 backdrop-blur-sm p-4 rounded-lg shadow-lg my-6 flex justify-between items-center animate-fade-in">
              <p className="font-semibold text-primary-800 dark:text-primary-200">You have unsaved changes!</p>
              <div className="flex gap-4">
                <button onClick={handleDiscardChanges} className="px-4 py-2 bg-gray-200 dark:bg-slate-600 text-gray-800 dark:text-gray-200 rounded-md hover:bg-gray-300 dark:hover:bg-slate-500 transition-colors">Discard</button>
                <button onClick={handleSaveChanges} className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">Save Changes</button>
              </div>
            </div>
          )}

          {/* Clinics Management */}
          <div className="mb-12">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Manage Clinics</h2>
              <button onClick={() => handleOpenClinicModal()} className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors">Add Clinic</button>
            </div>
            <div className="bg-white dark:bg-slate-800 shadow overflow-hidden sm:rounded-lg">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-slate-700">
                  <thead className="bg-gray-50 dark:bg-slate-700">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Name</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
                      <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-slate-800 divide-y divide-gray-200 dark:divide-slate-700">
                    {clinics.map((clinic) => (
                      <tr key={clinic.id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{clinic.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm"><StatusBadge status={clinic.status} /></td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-4">
                          {renderClinicActions(clinic)}
                          <button onClick={() => handleOpenClinicModal(clinic)} className="text-primary-600 hover:text-primary-900 dark:text-primary-400 dark:hover:text-primary-300">Edit</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Doctors Management */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Manage Doctors</h2>
              <button onClick={() => handleOpenDoctorModal()} className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors">Add Doctor</button>
            </div>
            <div className="bg-white dark:bg-slate-800 shadow overflow-hidden sm:rounded-lg">
               <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-slate-700">
                  <thead className="bg-gray-50 dark:bg-slate-700">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Name</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Specialty</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Clinic</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
                      <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-slate-800 divide-y divide-gray-200 dark:divide-slate-700">
                    {doctors.map((doctor) => (
                      <tr key={doctor.id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{doctor.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{doctor.specialty}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{clinicNameMap[doctor.clinicId] || 'N/A'}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm"><StatusBadge status={doctor.status} /></td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-4">
                          {renderDoctorActions(doctor)}
                          <button onClick={() => handleOpenDoctorModal(doctor)} className="text-primary-600 hover:text-primary-900 dark:text-primary-400 dark:hover:text-primary-300">Edit</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Clinic Modal */}
      {isClinicModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl p-6 w-full max-w-md">
            <h3 className="text-xl font-bold mb-4">{editingClinic ? 'Edit Clinic' : 'Add Clinic'}</h3>
            <form onSubmit={handleSaveClinic} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
                <input type="text" name="name" id="name" defaultValue={editingClinic?.name} required className="mt-1 input-field" />
              </div>
              <div>
                <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Image URL</label>
                <input type="url" name="imageUrl" id="imageUrl" defaultValue={editingClinic?.imageUrl} required className="mt-1 input-field" />
              </div>
              <div>
                <label htmlFor="status" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Status</label>
                <select name="status" id="status" defaultValue={editingClinic?.status || 'Available'} required className="mt-1 input-field">
                  <option value="Available">Available</option>
                  <option value="Not Available">Not Available</option>
                </select>
              </div>
              <div className="flex items-center gap-4 pt-4">
                {editingClinic && (
                  <button type="button" onClick={handleDeleteClinic} className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors">
                    Delete
                  </button>
                )}
                <div className="flex-grow"></div> {/* Spacer */}
                <button type="button" onClick={handleCloseModals} className="px-4 py-2 bg-gray-200 dark:bg-slate-600 text-gray-800 dark:text-gray-200 rounded-md hover:bg-gray-300 dark:hover:bg-slate-500">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Doctor Modal */}
      {isDoctorModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl p-6 w-full max-w-md">
            <h3 className="text-xl font-bold mb-4">{editingDoctor ? 'Edit Doctor' : 'Add Doctor'}</h3>
            <form onSubmit={handleSaveDoctor} className="space-y-4">
              <div>
                <label htmlFor="d-name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
                <input type="text" name="name" id="d-name" defaultValue={editingDoctor?.name} required className="mt-1 input-field" />
              </div>
              <div>
                <label htmlFor="specialty" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Specialty</label>
                <input type="text" name="specialty" id="specialty" defaultValue={editingDoctor?.specialty} required className="mt-1 input-field" />
              </div>
              <div>
                <label htmlFor="photoUrl" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Photo URL (Optional)</label>
                <input type="url" name="photoUrl" id="photoUrl" defaultValue={editingDoctor?.photoUrl ?? ''} className="mt-1 input-field" />
              </div>
              <div>
                <label htmlFor="clinicId" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Clinic</label>
                <select name="clinicId" id="clinicId" defaultValue={editingDoctor?.clinicId} required className="mt-1 input-field">
                  <option value="" disabled>Select a clinic</option>
                  {clinics.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="d-status" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Status</label>
                <select name="status" id="d-status" defaultValue={editingDoctor?.status || 'Available'} required className="mt-1 input-field">
                  <option value="Available">Available</option>
                  <option value="Not Available">Not Available</option>
                </select>
              </div>
              <div className="flex items-center gap-4 pt-4">
                {editingDoctor && (
                   <button type="button" onClick={handleDeleteDoctor} className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors">
                    Delete
                  </button>
                )}
                <div className="flex-grow"></div> {/* Spacer */}
                <button type="button" onClick={handleCloseModals} className="px-4 py-2 bg-gray-200 dark:bg-slate-600 text-gray-800 dark:text-gray-200 rounded-md hover:bg-gray-300 dark:hover:bg-slate-500">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
      <style>{`
        .input-field {
          display: block;
          width: 100%;
          padding: 0.5rem 0.75rem;
          background-color: transparent;
          border: 1px solid;
          border-radius: 0.375rem;
          box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
        }
        .dark .input-field {
          background-color: rgb(51 65 85);
          border-color: rgb(71 85 105);
          color: white;
        }
        .input-field {
           border-color: rgb(209 213 219);
           color: rgb(15 23 42);
        }
        .input-field:focus {
          outline: 2px solid transparent;
          outline-offset: 2px;
          border-color: rgb(59 130 246);
          box-shadow: 0 0 0 2px rgb(59 130 246 / 0.5);
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
      `}</style>
    </>
  );
};