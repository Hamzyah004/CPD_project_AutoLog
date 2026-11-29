import { cars } from '@/data/services';
import type { Car } from '@/types';

let selectedCarId: string = cars[0].id;
let launchLoginCompleted = false;

export function getSelectedCar(): Car {
  return cars.find((car) => car.id === selectedCarId) ?? cars[0];
}

export function setSelectedCarId(id: string): void {
  selectedCarId = id;
}

export function hasCompletedLaunchLogin(): boolean {
  return launchLoginCompleted;
}

export function markLaunchLoginComplete(): void {
  launchLoginCompleted = true;
}
