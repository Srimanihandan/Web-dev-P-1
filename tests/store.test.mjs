import { beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { dbService as db } from '../src/services/db.ts';
import { cartTotals, addLine } from '../src/services/cart.ts';

beforeEach(() => {
  const values = new Map();
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value)
  }});
});

test('adding the same item twice keeps one row without mutating the first cart', () => {
  const p = db.getProducts()[0];
  const first = addLine([], p);
  Object.freeze(first[0]);
  const second = addLine(first, p);
  assert.equal(first[0].quantity, 1);
  assert.equal(second.length, 1);
  assert.equal(second[0].quantity, 2);
});
test('invalid quantities and empty stock cannot add items', () => {
  const p = db.getProducts()[0];
  assert.deepEqual(addLine([], p, -3), []);
  assert.deepEqual(addLine([], { ...p, stock: 0 }), []);
  assert.equal(addLine([], { ...p, stock: 3 }, 8)[0].quantity, 3);
});
test('the cart charges delivery only below the free delivery threshold', () => {
  assert.equal(cartTotals([]).totalAmount, 0);
  assert.equal(cartTotals([{ price: 499.99, quantity: 1 }]).totalAmount, 554.99);
  assert.deepEqual(cartTotals([{ price: 250, quantity: 2 }]),
    { cartCount: 2, subtotal: 500, tax: 25, deliveryCharge: 0, totalAmount: 525 });
});
test('a pending order reserves no stock and payment updates stock only once', () => {
  const p = db.getProducts()[0];
  const order = { id: 'test', userId: 'one', createdAt: new Date().toISOString(),
    items: [{productId:p.id, quantity:2}], paymentStatus:'pending' };
  db.saveOrder(order);
  assert.equal(db.getProductById(p.id).stock, p.stock);
  const paid = {...order, paymentStatus:'paid'};
  db.saveOrder(paid);
  db.saveOrder(paid);
  assert.equal(db.getProductById(p.id).stock, p.stock - 2);
  assert.equal(db.getOrdersByUserId('one').length, 1);
  assert.equal(db.getOrdersByUserId('two').length, 0);
});
test('a repeated payment does not inflate the chart and failed entries do not count', () => {
  localStorage.setItem('farmfresh_payments', '[]');
  const payment = { id: 't1', type: 'order', amount: 240, status: 'success', createdAt: new Date().toISOString() };
  db.savePayment(payment);
  db.savePayment(payment);
  db.savePayment({...payment, id:'t2', status:'failed'});
  const summary = db.getAnalytics();
  assert.equal(summary.totalRevenue, 240);
  assert.equal(summary.salesTrend.at(-1).orders, 240);
  assert.equal(summary.salesTrend.at(-1).subscriptions, 0);
  assert.deepEqual(summary.salesTrend, db.getAnalytics().salesTrend);
});
test('an empty store reports zero sales instead of fabricated chart values', () => {
  for (const key of ['orders', 'payments']) localStorage.setItem('farmfresh_' + key, '[]');
  const summary = db.getAnalytics();
  assert.deepEqual(summary.categoryData, []);
  assert.equal(summary.salesTrend.length, 6);
  assert.ok(summary.salesTrend.every(row => row.sales === 0));
});
