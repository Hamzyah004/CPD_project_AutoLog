import { create } from 'zustand';
import * as api from '@/data/api';
import { cars } from '@/data/services';
import type { Car, ServiceLog } from '@/types';

export type Status = 'idle' | 'loading' | 'error' | 'ready';
export type ServiceData = Omit<ServiceLog, 'id' | 'photoUrl'>;

type ServicesState = {
  services: ServiceLog[];
  status: Status;
  selectedCarId: string;
  launchLoginCompleted: boolean;
  load: () => Promise<void>;
  refresh: () => Promise<void>;
  addService: (data: ServiceData) => Promise<ServiceLog>;
  updateService: (id: string, data: ServiceData) => Promise<ServiceLog>;
  deleteService: (id: string) => void;
  selectCar: (carId: string) => void;
  markLaunchLoginComplete: () => void;
};

export const useServicesStore = create<ServicesState>()((set, get) => ({
  services: [],
  status: 'idle',
  selectedCarId: cars[0].id,
  launchLoginCompleted: false,

  load: async () => {
    if (get().status === 'loading') return;
    set({ status: 'loading' });
    try {
      const services = await api.fetchServices();
      set({ services, status: 'ready' });
    } catch {
      set({ status: 'error' });
    }
  },

  refresh: async () => {
    try {
      const services = await api.fetchServices();
      set({ services, status: 'ready' });
    } catch {
      // Keep the current list on screen if pull-to-refresh fails
    }
  },

  addService: async (data) => {
    const created = await api.saveService(data);
    set((state) => ({ services: [created, ...state.services] }));
    return created;
  },

  updateService: async (id, data) => {
    const updated = await api.updateService(id, data);
    set((state) => ({
      services: state.services.map((s) => (s.id === id ? updated : s)),
    }));
    return updated;
  },

  deleteService: (id) => {
    api.deleteService(id);
    set((state) => ({
      services: state.services.filter((s) => s.id !== id),
    }));
  },

  selectCar: (carId) => set({ selectedCarId: carId }),

  markLaunchLoginComplete: () => set({ launchLoginCompleted: true }),
}));

export function useService(id: string): ServiceLog | undefined {
  return useServicesStore((state) =>
    state.services.find((service) => service.id === id)
  );
}

export function useSelectedCar(): Car {
  const selectedCarId = useServicesStore((state) => state.selectedCarId);
  return cars.find((car) => car.id === selectedCarId) ?? cars[0];
}
