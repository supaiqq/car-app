import { FIELDS } from './config.js';
import { state } from './state.js';
import {
  form,
  formTitle,
  submitButton,
  batchSizeInput,
  batchStartButton,
  batchStatus,
  searchField,
  searchValue,
  sortField,
  sortDir,
} from './dom.js';
import { addCar, updateCar, searchCars, sortCars } from './cars.js';
import { render } from './view.js';



/* : формирование массива заданного количества  */
export function startBatch(size) {
  const target = Math.max(1, Math.floor(size));
  state.batch = { target: target, done: 0 };
  state.editingId = null;
  form.reset();
  batchSizeInput.value = target;
  setFormMode('batch');
  updateBatchStatus();
  focusFirstField();
}

export function cancelBatch() {
  state.batch = null;
  form.reset();
  setFormMode('single');
  updateBatchStatus();
}

function updateBatchStatus() {
  if (!state.batch) {
    batchSizeInput.disabled = false;
    batchStartButton.textContent = 'Ввести заданное количество';
    batchStatus.textContent = 'Механизм ввода: заранее заданное количество объектов';
    return;
  }
  batchSizeInput.disabled = true;
  batchStartButton.textContent = 'Отменить ввод';
  batchStatus.textContent =
    'Ввод массива: ' + state.batch.done + ' из ' + state.batch.target +
    ' (осталось ' + (state.batch.target - state.batch.done) + ')';
}

/*  Чтение и проверка формы  */
function readForm() {
  const car = {};
  FIELDS.forEach(function (field) {
    const raw = form.elements[field.key].value.trim();
    car[field.key] = field.type === 'number' ? Number(raw) : raw;
  });
  return car;
}

function validateCar(car) {
  const invalid = FIELDS.find(function (field) {
    const value = car[field.key];
    if (field.type === 'number') {
      return !Number.isFinite(value) || value <= 0;
    }
    return value === '';
  });
  if (invalid) {
    markInvalid(invalid.key);
    return false;
  }
  return true;
}

function markInvalid(key) {
  const input = form.elements[key];
  input.classList.add('garage__input_invalid');
  input.focus();
  input.addEventListener('input', function handler() {
    input.classList.remove('garage__input_invalid');
    input.removeEventListener('input', handler);
  });
}

/*  Режимы формы  */
function setFormMode(mode) {
  if (mode === 'edit') {
    formTitle.textContent = 'Изменение записи';
    submitButton.textContent = 'Сохранить изменения';
  } else if (mode === 'batch') {
    formTitle.textContent = 'Формирование массива';
    submitButton.textContent = 'Добавить автомобиль';
  } else {
    formTitle.textContent = 'Добавить автомобиль';
    submitButton.textContent = 'Добавить в базу';
  }
}

function focusFirstField() {
  form.elements[FIELDS[0].key].focus();
}

/* Редактирование записи  */
export function startEdit(car) {
  state.editingId = car.id;
  state.batch = null;
  updateBatchStatus();
  FIELDS.forEach(function (field) {
    form.elements[field.key].value = car[field.key];
  });
  setFormMode('edit');
  form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  focusFirstField();
}

/*  Отправка форм  */
export function submitCarForm() {
  const car = readForm();
  if (!validateCar(car)) {
    return;
  }

  if (state.editingId !== null) {
    updateCar(state.editingId, car);
    state.editingId = null;
    form.reset();
    setFormMode('single');
    render();
    return;
  }

  addCar(car);
  form.reset();

  if (state.batch) {
    batchSizeInput.value = state.batch.target;
    state.batch.done += 1;
    if (state.batch.done >= state.batch.target) {
      const total = state.batch.target;
      state.batch = null;
      setFormMode('single');
      updateBatchStatus();
      batchStatus.textContent = 'Массив сформирован: добавлено записей — ' + total;
    } else {
      updateBatchStatus();
    }
  }

  focusFirstField();
}

export function submitSearchForm() {
  searchCars(searchField.value, searchValue.value.trim());
}

export function submitSortForm() {
  sortCars(sortField.value, sortDir.value);
}
