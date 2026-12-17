import { STORAGE_KEY } from './config.js';
import { state } from './state.js';

/* Хранение данных в localStorage (замена сервера для курсовой работы). */

export function saveCars() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cars));
}

export function loadCars() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved)) {
      return saved;
    }
  } catch (error) {
    console.warn('Не удалось прочитать сохранённые записи', error);
  }
  return [];
}

/* Демонстрационные записи, показываются при первом запуске */
export function createDemoCars() {
  return [
    { brand: 'Toyota Camry', color: 'Белый', serial: 'VIN-0001', regNumber: 'А123БВ77', year: 2020, inspectionYear: 2024, price: 2450000 },
    { brand: 'Kia Rio', color: 'Красный', serial: 'VIN-0002', regNumber: 'В456ЕК50', year: 2018, inspectionYear: 2023, price: 1150000 },
    { brand: 'Volkswagen Tiguan', color: 'Серый', serial: 'VIN-0003', regNumber: 'С789МН99', year: 2022, inspectionYear: 2025, price: 3890000 },
  ];
}
