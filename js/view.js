import { FIELDS, COLOR_MAP } from './config.js';
import { state } from './state.js';
import { listElement, emptyElement, listStatus, template } from './dom.js';

/* Просмотр записей  и вспомогательное форматирование.*/

/* Отрисовка списка с учётом активных поиска и сортировки */
export function render() {
  const fieldsByKey = {};
  FIELDS.forEach(function (field) {
    fieldsByKey[field.key] = field;
  });

  let visible = state.cars.slice();

  // применяем поиск 
  if (state.query) {
    const field = fieldsByKey[state.query.key];
    visible = visible.filter(function (car) {
      if (field.type === 'number') {
        return Number(car[state.query.key]) === Number(state.query.value);
      }
      return String(car[state.query.key]).toLowerCase().indexOf(state.query.value.toLowerCase()) !== -1;
    });
  }

  // применяем сортировку (
  if (state.sort) {
    const field = fieldsByKey[state.sort.key];
    const factor = state.sort.dir === 'desc' ? -1 : 1;
    visible.sort(function (a, b) {
      if (field.type === 'number') {
        return (Number(a[state.sort.key]) - Number(b[state.sort.key])) * factor;
      }
      return String(a[state.sort.key]).localeCompare(String(b[state.sort.key]), 'ru') * factor;
    });
  }

  listElement.innerHTML = '';
  visible.forEach(function (car) {
    listElement.append(createCard(car));
  });

  emptyElement.hidden = visible.length !== 0;
  updateStatus(visible.length);
}

/* Карточка одной записи  */
function createCard(car) {
  // корень шаблона — <li>, внутри него лежит <article class="garage__card">
  const item = template.content.firstElementChild.cloneNode(true);
  const card = item.querySelector('.garage__card');
  card.dataset.id = String(car.id);

  card.querySelector('.garage__card-brand').textContent = car.brand;
  card.querySelector('.garage__card-color').textContent = car.color;
  card.querySelector('.garage__swatch').style.setProperty('--swatch', getColorHex(car.color));

  card.querySelector('[data-key="serial"]').textContent = car.serial;
  card.querySelector('[data-key="regNumber"]').textContent = car.regNumber;
  card.querySelector('[data-key="year"]').textContent = car.year;
  card.querySelector('[data-key="inspectionYear"]').textContent = car.inspectionYear;
  card.querySelector('[data-key="price"]').textContent = formatPrice(car.price);

  return item;
}

/* Строка состояния над списком */
function updateStatus(count) {
  const parts = [];
  if (state.query) {
    const field = FIELDS.find(function (item) {
      return item.key === state.query.key;
    });
    parts.push('поиск: ' + field.label + ' — «' + state.query.value + '»');
  }
  if (state.sort) {
    const field = FIELDS.find(function (item) {
      return item.key === state.sort.key;
    });
    parts.push('сортировка: ' + field.label + ' (' + (state.sort.dir === 'desc' ? 'убывание' : 'возрастание') + ')');
  }
  listStatus.textContent = parts.length
    ? 'Найдено: ' + count + ' · ' + parts.join(' · ')
    : 'Показаны все записи: ' + count;
}

function formatPrice(value) {
  return new Intl.NumberFormat('ru-RU').format(value) + ' ₽';
}

function getColorHex(name) {
  return COLOR_MAP[String(name).trim().toLowerCase()] || '#8b93a7';
}
