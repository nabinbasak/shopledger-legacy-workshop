'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');

const invoice = require('../lib/invoice');
const pricing = require('../lib/pricing');
const config = require('../config');

function makeOrder(overrides) {
  return Object.assign({
    id: 42,
    date: '01/03/2022',
    customer: 'In-memory customer',
    paymentMode: 'cash',
    status: 'completed',
    coupon: '',
    items: [{ id: 1, sku: 'RICE-1', name: 'Rice', hsn: '1006', price: 100, qty: 1 }]
  }, overrides || {});
}

test('invoice uses the billed HSN slab and matches billed GST', function () {
  const order = makeOrder();
  const billed = pricing.computeTotals(order.items, order.coupon);
  const printed = invoice.computeInvoiceFigures(order);

  assert.equal(billed.subtotal, 100);
  assert.equal(billed.tax, 5);
  assert.equal(billed.total, 105);
  assert.equal(printed.subtotal, billed.subtotal);
  assert.equal(printed.rows[0].gstPercent, 5);
  assert.equal(printed.tax, billed.tax);
  assert.equal(printed.total, billed.total);
});

test('invoice applies the billed coupon cap and discount before calculating GST', function () {
  const order = makeOrder({
    coupon: 'SAVE10',
    items: [{ id: 2, sku: 'DAL-1', name: 'Dal', hsn: '0713', price: 600, qty: 1 }]
  });
  const billed = pricing.computeTotals(order.items, order.coupon);
  const printed = invoice.computeInvoiceFigures(order);

  assert.equal(billed.discount, 60);
  assert.equal(billed.tax, 27);
  assert.equal(billed.total, 567);
  assert.equal(printed.discount, billed.discount);
  assert.equal(printed.tax, billed.tax);
  assert.equal(printed.total, billed.total);
});

test('invoice preserves a stored discount after its coupon is deactivated', function () {
  const coupon = config.coupons.SAVE10;
  const wasActive = coupon.active;
  coupon.active = false;

  try {
    const order = makeOrder({
      coupon: 'SAVE10',
      discount: 60,
      items: [{ id: 2, sku: 'DAL-1', name: 'Dal', hsn: '0713', price: 600, qty: 1 }]
    });
    const printed = invoice.computeInvoiceFigures(order);

    assert.equal(printed.discount, 60);
    assert.equal(printed.tax, 27);
    assert.equal(printed.total, 567);
  } finally {
    coupon.active = wasActive;
  }
});

test('invoice does not flag an order whose stored billed figures match pricing', function () {
  const order = makeOrder({ subtotal: 100, discount: 0, tax: 5, total: 105 });
  const html = invoice.render(order);

  assert.doesNotMatch(html, /Accountant Reconciliation Notice/);
});

test('invoice treats fractional gstRate consistently with pricing', function () {
  const order = makeOrder({
    items: [{ id: 3, sku: 'X', name: 'Item', gstRate: 0.18, price: 100, qty: 1 }]
  });
  const billed = pricing.computeTotals(order.items, '');
  const printed = invoice.computeInvoiceFigures(order);

  assert.equal(billed.tax, 18);
  assert.equal(printed.rows[0].gstPercent, 18);
  assert.equal(printed.tax, billed.tax);
});
