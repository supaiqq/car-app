/* Общее состояние приложения  */
export const state = {
  cars: [], // массив объектов — записей «базы данных»
  query: null, // активный поиск: { key, value }
  sort: null, // активная сортировка: { key, dir }
  editingId: null, // id редактируемой записи
  batch: null, // режим формирования массива: { target, done }
  lastId: 0, // счётчик идентификаторов
};
