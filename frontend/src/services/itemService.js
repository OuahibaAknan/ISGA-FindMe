import { items } from '../data/items.js';

const STORAGE_KEY = 'isga-findme-items-v1';
const USE_API = import.meta.env?.VITE_USE_API === 'true';
const API_URL = (import.meta.env?.VITE_API_URL || 'http://localhost:8080').replace(/\/$/, '');

function readItems() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    } catch { }
  }
  return items.map(item => ({ ...item }));
}
function saveItems(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}
export function normalize(value = '') {
  return String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}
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

async function request(path, options = {}) {
  const response = await fetch(API_URL + path, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers }
  });
  if (!response.ok) throw new Error('La requete a echoue. Veuillez reessayer.');
  return response.status === 204 ? null : response.json();
}

// Traduction backend -> frontend : name devient title, eventDate devient date
function toFront(item) {
  if (!item) return null;
  return {
    id: item.id,
    title: item.name,
    description: item.description || '',
    category: item.category || '',
    type: item.type,
    date: item.eventDate || '',
    location: item.location || '',
    status: item.status,
    image: item.photoUrl || '',
    userId: item.userId || null,
    ownerName: item.ownerName || ''
  };
}

// Le backend veut un categoryId (nombre), le front a un nom de categorie (texte)
async function getCategoryId(categoryName) {
  const categories = await request('/api/categories');
  const found = categories.find(c => normalize(c.name) === normalize(categoryName));
  if (!found) throw new Error('Categorie introuvable dans la base de donnees.');
  return found.id;
}

// Recupere les objets. Si userId est fourni, seulement les objets de cet utilisateur.
export async function getItems(userId) {
  if (USE_API) {
    const path = userId ? '/api/items?userId=' + encodeURIComponent(userId) : '/api/items';
    const list = await request(path);
    return list.map(toFront);
  }
  return readItems();
}

// Recherche/filtre sur les objets (limites a l'utilisateur si userId est fourni)
export async function searchItems(filters = {}, userId) {
  if (USE_API) {
    const list = await getItems(userId);
    return filterItems(list, filters);
  }
  return filterItems(readItems(), filters);
}
export async function getItemById(id) {
  if (USE_API) return toFront(await request('/api/items/' + encodeURIComponent(id)));
  return readItems().find(item => String(item.id) === String(id)) || null;
}
export async function createItem(data) {
  if (USE_API) {
    const categoryId = await getCategoryId(data.category);
    const body = {
      name: data.title,
      description: data.description,
      type: data.type,
      categoryId: categoryId,
      location: data.location,
      eventDate: data.date,
      photoUrl: data.image && !data.image.startsWith('data:') ? data.image : null,
      userId: data.userId || null
    };
    return toFront(await request('/api/items', { method: 'POST', body: JSON.stringify(body) }));
  }
  const list = readItems();
  const id = Math.max(0, ...list.map(item => Number(item.id) || 0)) + 1;
  const item = { ...data, id, status: 'OPEN' };
  saveItems([item, ...list]);
  return item;
}
export async function updateItemStatus(id, status, ownerContact) {
  if (!['OPEN', 'RETURNED'].includes(status)) throw new Error('Statut invalide.');
  if (USE_API) return toFront(await request('/api/items/' + encodeURIComponent(id) + '/status', {
    method: 'PUT', body: JSON.stringify({ status })
  }));
  const list = readItems();
  const item = list.find(entry => String(entry.id) === String(id));
  if (!item) throw new Error('Objet introuvable.');
  if (!ownerContact || normalize(item.ownerContact) !== normalize(ownerContact)) {
    throw new Error('Cette declaration ne vous appartient pas.');
  }
  const updated = { ...item, status };
  saveItems(list.map(entry => entry.id === item.id ? updated : entry));
  return updated;
}
