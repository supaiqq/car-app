/* Свойства записи: ключ, подпись и тип (для ввода, поиска и сортировки) */
export const FIELDS = [
  { key: 'brand', label: 'Марка', type: 'text' },
  { key: 'color', label: 'Цвет', type: 'text' },
  { key: 'serial', label: 'Серийный номер', type: 'text' },
  { key: 'regNumber', label: 'Регистрационный номер', type: 'text' },
  { key: 'year', label: 'Год выпуска', type: 'number' },
  { key: 'inspectionYear', label: 'Год техосмотра', type: 'number' },
  { key: 'price', label: 'Цена, ₽', type: 'number' },
];

/* Соответствие названий цветов и hex — для цветового маркера в карточке */
export const COLOR_MAP = {
  белый: '#f2f4f8',
  черный: '#22262f',
  чёрный: '#22262f',
  красный: '#ef4444',
  синий: '#3b82f6',
  зеленый: '#22c55e',
  зелёный: '#22c55e',
  серый: '#9aa3b2',
  желтый: '#facc15',
  жёлтый: '#facc15',
  серебристый: '#cbd5e1',
  оранжевый: '#f97316',
  коричневый: '#8b5e34',
  голубой: '#38bdf8',
  бежевый: '#e3d5c0',
  бордовый: '#9f1239',
  фиолетовый: '#a855f7',
  розовый: '#ec4899',
};

/* Ключ, под которым список записей хранится в localStorage */
export const STORAGE_KEY = 'car-database';
