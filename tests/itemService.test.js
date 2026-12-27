import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { items } from '../src/data/items.js';
import { filterItems, getItems, searchItems, getItemById, createItem, updateItemStatus } from '../src/services/itemService.js';

// Remplacement simple de localStorage pour exécuter les tests hors navigateur.
const storage = new Map();
Object.defineProperty(globalThis, 'localStorage', { value: {
  getItem: key => storage.get(key) ?? null,
  setItem: (key, value) => storage.set(key, value),
  removeItem: key => storage.delete(key)
}, configurable: true });
beforeEach(() => storage.clear());

test('Recherche insensible aux accents et majuscules', () => {
  assert.deepEqual(filterItems(items, { q: 'CLES' }).map(i => i.id), [3]);
});
test('Recherche avec plusieurs mots, lieu et type', () => {
  assert.deepEqual(filterItems(items, { q: 'sac bibliotheque', type: 'FOUND' }).map(i => i.id), [2]);
  assert.equal(filterItems(items, { q: 'AirPods', type: 'FOUND' }).length, 0);
});
test('Liste, recherche et détails', async () => {
  assert.equal((await getItems()).length, 6);
  assert.equal((await searchItems({ q: 'AirPods' }))[0].id, 1);
  assert.equal((await getItemById('3')).title, 'Trousseau de clés');
  assert.equal(await getItemById('999'), null);
});
test('La déclaration est enregistrée localement et peut être recherchée', async () => {
  const newItem = await createItem({ ...items[0], title: 'Parapluie rouge' });
  assert.equal(newItem.id, 7);
  assert.equal((await searchItems({ q: 'parapluie' }))[0].id, 7);
});
test('Le changement de statut est réservé au déclarant en mode démo', async () => {
  await assert.rejects(updateItemStatus(1, 'RETURNED', 'autre@example.com'));
  const updated = await updateItemStatus(1, 'RETURNED', 'ouahiba@example.com');
  assert.equal(updated.status, 'RETURNED');
  assert.equal((await getItemById(1)).status, 'RETURNED');
});
