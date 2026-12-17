/* Ссылки на элементы страницы.
   Модули выполняются после разбора DOM, поэтому элементы уже доступны. */

export const form = document.getElementById('car-form');
export const formTitle = document.getElementById('car-form-title');
export const submitButton = document.getElementById('car-submit');
export const resetButton = document.getElementById('car-reset');

export const batchSizeInput = document.getElementById('batch-size');
export const batchStartButton = document.getElementById('batch-start');
export const batchStatus = document.getElementById('batch-status');

export const searchForm = document.getElementById('search-form');
export const searchField = document.getElementById('search-field');
export const searchValue = document.getElementById('search-value');
export const searchReset = document.getElementById('search-reset');

export const sortForm = document.getElementById('sort-form');
export const sortField = document.getElementById('sort-field');
export const sortDir = document.getElementById('sort-dir');
export const sortReset = document.getElementById('sort-reset');

export const listElement = document.getElementById('car-list');
export const emptyElement = document.getElementById('car-empty');
export const listStatus = document.getElementById('list-status');
export const deleteSelectedButton = document.getElementById('delete-selected');
export const template = document.getElementById('car-template');
