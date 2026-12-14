var test = require('node:test');
var assert = require('node:assert/strict');
var invoice = require('../lib/invoice');
var pricing = require('../lib/pricing');

test('invoice uses the configured HSN GST slab', function () {
  var figures = invoice.computeInvoiceFigures({
    items: [{ name: 'Rice', hsn: '1006', price: 140, qty: 2 }]
  });

  assert.equal(figures.rows[0].gstPercent, 5);
  assert.equal(figures.tax, 14);
});

test('invoice applies the coupon cap to subtotal before calculating GST', function () {
  var figures = invoice.computeInvoiceFigures({
    coupon: 'SAVE10',
    items: [{ name: 'Rice', hsn: '1006', price: 2240, qty: 1 }]
  });

  assert.equal(figures.tax, 104.5);
  assert.equal(figures.discount, 150);
  assert.equal(figures.total, 2194.5);
});

test('invoice reproduces checkout HSN tax, capped coupon, and total', function () {
  var order = {
    coupon: 'SAVE10',
    items: [{ name: 'Rice', sku: 'RICE-5KG', hsn: '1006', price: 2240, qty: 1 }]
  };
  var figures = invoice.computeInvoiceFigures(order);
  var checkout = pricing.computeTotals(order.items, order.coupon);

  assert.equal(figures.rows[0].gstPercent, 5);
  assert.equal(figures.rows[0].lineTax, 104.5);
  assert.equal(figures.subtotal, checkout.subtotal);
  assert.equal(figures.discount, checkout.discount);
  assert.equal(figures.tax, checkout.tax);
  assert.equal(figures.cgst, checkout.cgst);
  assert.equal(figures.sgst, checkout.sgst);
  assert.equal(figures.total, checkout.total);
  assert.equal(figures.total, 2194.5);
});
