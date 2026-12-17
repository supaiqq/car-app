import { state } from './state.js';
import { saveCars } from './storage.js';
import { render } from './view.js';
import { listElement } from './dom.js';



/*  Дополнение массива новым объектом */
export function addCar(car) {
  car.id = ++state.lastId;
  state.cars.push(car);
  saveCars();
  render();
}

/* Изменение существующей записи */
export function updateCar(id, data) {
  state.cars = state.cars.map(function (car) {
    return car.id === id ? Object.assign({}, car, data) : car;
  });
  saveCars();
}

/*  Поиск и вывод объектов с заданным значением свойства */
export function searchCars(key, value) {
  state.query = value === '' ? null : { key: key, value: value };
  render();
}

/*  Упорядочение массива по заданному свойству */
export function sortCars(key, direction) {
  state.sort = { key: key, dir: direction };
  render();
}

/*  Удаление одной записи */
export function removeCar(id) {
  state.cars = state.cars.filter(function (car) {
    return car.id !== id;
  });
  saveCars();
  render();
}

/*  Удаление нескольких выбранных записей */
export function removeSelected() {
  const checked = listElement.querySelectorAll('.garage__checkbox:checked');
  if (checked.length === 0) {
    return;
  }
  const ids = [];
  checked.forEach(function (box) {
    ids.push(Number(box.closest('.garage__card').dataset.id));
  });
  state.cars = state.cars.filter(function (car) {
    return ids.indexOf(car.id) === -1;
  });
  saveCars();
  render();
}
