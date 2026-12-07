import type { ServiceLog } from '@/types';
import { services } from './services';

const WRENCH_SKETCH_URL = 'https://img.icons8.com/ios/400/64748b/wrench--v1.png';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

let nextId = services.length + 1;

export async function fetchServices(
  options: { fail?: boolean } = {}
): Promise<ServiceLog[]> {
  await wait(800);
  if (options.fail) throw new Error('Could not load services');
  return [...services];
}

export function getService(id: string): ServiceLog | undefined {
  return services.find((service) => service.id === id);
}

export async function saveService(
  data: Omit<ServiceLog, 'id' | 'photoUrl'>
): Promise<ServiceLog> {
  await wait(600);
  const created: ServiceLog = {
    ...data,
    id: String(nextId++),
    photoUrl: WRENCH_SKETCH_URL,
  };
  services.unshift(created);
  return created;
}

export async function updateService(
  id: string,
  data: Omit<ServiceLog, 'id' | 'photoUrl'>
): Promise<ServiceLog> {
  await wait(600);
  const index = services.findIndex((service) => service.id === id);
  if (index === -1) {
    throw new Error('Service not found');
  }
  const updated: ServiceLog = {
    ...services[index],
    ...data,
    id: services[index].id,
    photoUrl: services[index].photoUrl,
  };
  services[index] = updated;
  return updated;
}

export function deleteService(id: string): void {
  const index = services.findIndex((service) => service.id === id);
  if (index !== -1) {
    services.splice(index, 1);
  }
}
