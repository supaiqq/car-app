import { FIELDS } from './config.js';
import { state } from './state.js';
import { saveCars, loadCars, createDemoCars } from './storage.js';
import { render } from './view.js';
import { removeCar, removeSelected } from './cars.js';
import {
  startBatch,
  cancelBatch,
  startEdit,
  submitCarForm,
  submitSearchForm,
  submitSortForm,
} from './form.js';
import {
  form,
  searchForm,
  sortForm,
  batchSizeInput,
  batchStartButton,
  resetButton,
  searchValue,
  searchReset,
  sortReset,
  deleteSelectedButton,
  listElement,
  searchField,
  sortField,
} from './dom.js';


/* Заполнение списков свойств в поиске и сортировке  */
function fillFieldSelects() {
  FIELDS.forEach(function (field) {
    [searchField, sortField].forEach(function (select) {
      const option = document.createElement('option');
      option.value = field.key;
      option.textContent = field.label;
      select.append(option);
    });
  });
}

/* Отправка формы по клику на кнопку и по Enter  */
function bindFormActions(formElement, handler) {
  formElement.addEventListener('submit', function (evt) {
    evt.preventDefault();
    handler();
  });
  formElement.addEventListener('click', function (evt) {
    if (evt.target.closest('button[type="submit"]')) {
      evt.preventDefault();
      handler();
    }
  });
}

/*  Привязка обработчиков  */
function bindEvents() {
  bindFormActions(form, submitCarForm);
  bindFormActions(searchForm, submitSearchForm);
  bindFormActions(sortForm, submitSortForm);

  batchStartButton.addEventListener('click', function () {
    if (state.batch) {
      cancelBatch();
    } else {
      startBatch(Number(batchSizeInput.value) || 1);
    }
  });

  resetButton.addEventListener('click', function () {
    state.editingId = null;
    cancelBatch();
  });

  searchReset.addEventListener('click', function () {
    searchValue.value = '';
    state.query = null;
    render();
  });

  sortReset.addEventListener('click', function () {
    state.sort = null;
    render();
  });

  deleteSelectedButton.addEventListener('click', removeSelected);

  // Делегирование кликов по карточкам: «Удалить» и «Изменить»
  listElement.addEventListener('click', function (evt) {
    const card = evt.target.closest('.garage__card');
    if (!card) {
      return;
    }
    const id = Number(card.dataset.id);
    if (evt.target.closest('.garage__card-delete')) {
      removeCar(id);
    } else if (evt.target.closest('.garage__card-edit')) {
      const car = state.cars.find(function (item) {
        return item.id === id;
      });
      if (car) {
        startEdit(car);
      }
    }
  });
}

/* Запуск  */
function init() {
  fillFieldSelects();

  state.cars = loadCars();
  if (state.cars.length === 0) {
    state.cars = createDemoCars().map(function (car, index) {
      return Object.assign({}, car, { id: index + 1 });
    });
    saveCars();
  }

  state.lastId = state.cars.reduce(function (max, car) {
    return Math.max(max, Number(car.id) || 0);
  }, 0);

  bindEvents();
  render();
}

init();
