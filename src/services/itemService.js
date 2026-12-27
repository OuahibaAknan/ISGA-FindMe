import { items } from '../data/items.js';

const STORAGE_KEY = 'isga-findme-items-v1';
const USE_API = import.meta.env?.VITE_USE_API === 'true';
const API_URL = (import.meta.env?.VITE_API_URL || 'http://localhost:8080').replace(/\/$/, '');

// Le mode fictif utilise le stockage du navigateur, sans serveur.
function readItems() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    } catch { /* Si les données sont invalides, reprendre les données initiales. */ }
  }
  return items.map(item => ({ ...item }));
}
function saveItems(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}
export function normalize(value = '') {
  return String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

// Fonction pure : facile à tester et à expliquer.
export function filterItems(list, filters = {}) {
  const words = normalize(filters.q).split(/\s+/).filter(Boolean);
  return list.filter(item => {
    const content = normalize([item.title, item.description, item.category, item.location].join(' '));
    return words.every(word => content.includes(word)) &&
      (!filters.type || item.type === filters.type) &&
      (!filters.category || item.category === filters.category) &&
      (!filters.status || item.status === filters.status) &&
      (!filters.date || item.date === filters.date);
  });
}

// Point unique pour les requêtes HTTP du futur backend.
async function request(path, options = {}) {
  const response = await fetch(API_URL + path, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers }
  });
  if (!response.ok) throw new Error('La requête a échoué. Veuillez réessayer.');
  return response.status === 204 ? null : response.json();
}

// Les cinq méthodes correspondent aux cinq routes attendues.
export async function getItems() {
  if (USE_API) return request('/api/items');
  return readItems();
}
export async function searchItems(filters = {}) {
  if (USE_API) {
    const params = new URLSearchParams(Object.entries(filters).filter(([, value]) => value));
    return request('/api/items/search?' + params);
  }
  return filterItems(readItems(), filters);
}
export async function getItemById(id) {
  if (USE_API) return request('/api/items/' + encodeURIComponent(id));
  return readItems().find(item => String(item.id) === String(id)) || null;
}
export async function createItem(data) {
  if (USE_API) return request('/api/items', { method: 'POST', body: JSON.stringify(data) });
  const list = readItems();
  const id = Math.max(0, ...list.map(item => Number(item.id) || 0)) + 1;
  const item = { ...data, id, status: 'OPEN' };
  saveItems([item, ...list]);
  return item;
}
export async function updateItemStatus(id, status, ownerContact) {
  if (!['OPEN', 'RETURNED'].includes(status)) throw new Error('Statut invalide.');
  if (USE_API) return request('/api/items/' + encodeURIComponent(id) + '/status', {
    method: 'PUT', body: JSON.stringify({ status })
  });
  const list = readItems();
  const item = list.find(entry => String(entry.id) === String(id));
  if (!item) throw new Error('Objet introuvable.');
  if (!ownerContact || normalize(item.ownerContact) !== normalize(ownerContact)) {
    throw new Error('Cette déclaration ne vous appartient pas.');
  }
  const updated = { ...item, status };
  saveItems(list.map(entry => entry.id === item.id ? updated : entry));
  return updated;
}
