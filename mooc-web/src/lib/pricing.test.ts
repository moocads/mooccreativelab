// Run with: npm test  (node --test, no extra dependencies)
import { test } from "node:test";
import assert from "node:assert/strict";
import { annualFromMonthly, convertFromUsd, currencyForCountry, enterpriseMonthly, formatMoney, multiPageBuildFee, price, shopifyBuildFee } from "./pricing.ts";

test("multi-page build fee follows the spec examples", () => {
  const cases: [number, number][] = [[1, 1500], [5, 1500], [6, 1620], [8, 1860], [10, 2100], [11, 2160], [15, 2400], [20, 2700]];
  for (const [pages, fee] of cases) assert.equal(multiPageBuildFee(pages), fee, `${pages} pages`);
});

test("shopify build fee by SKU tier", () => {
  const cases: [number, number][] = [
    [0, 3500], [10, 3500], [11, 4000], [50, 4000], [51, 4500], [100, 4500], [101, 5000], [200, 5000],
    [201, 5500], [300, 5500], [301, 6000], [350, 6000], [351, 6500], [400, 6500], [401, 7000], [1000, 12500],
  ];
  for (const [skus, fee] of cases) assert.equal(shopifyBuildFee(skus), fee, `${skus} SKUs`);
});

test("invalid counts are rejected", () => {
  assert.throws(() => multiPageBuildFee(0));
  assert.throws(() => multiPageBuildFee(2.5));
  assert.throws(() => shopifyBuildFee(-1));
});

test("fixed exchange rates match the spec table", () => {
  const cases: [number, number, number][] = [[50, 70, 350], [200, 280, 1400], [1500, 2100, 10500], [120, 168, 840], [60, 84, 420], [3500, 4900, 24500], [1200, 1680, 8400], [800, 1120, 5600]];
  for (const [usd, cad, cny] of cases) {
    assert.equal(convertFromUsd(usd, "USD"), usd);
    assert.equal(convertFromUsd(usd, "CAD"), cad);
    assert.equal(convertFromUsd(usd, "CNY"), cny);
  }
  assert.equal(annualFromMonthly(200), 2400);
});

test("currency by country", () => {
  assert.equal(currencyForCountry("CA"), "CAD");
  assert.equal(currencyForCountry("ca"), "CAD");
  assert.equal(currencyForCountry("CN"), "CNY");
  assert.equal(currencyForCountry("US"), "USD");
  assert.equal(currencyForCountry("GB"), "USD");
  assert.equal(currencyForCountry(null), "USD");
  assert.equal(currencyForCountry(undefined), "USD");
});

test("formatting", () => {
  assert.equal(formatMoney(24500, "CNY", "zh"), "¥24,500");
  assert.equal(price(1500, "CAD", "en"), "$2,100");
  assert.equal(price(0, "USD", "en"), "$0");
});

test("enterprise uses fixed CAD/USD prices, never RMB", () => {
  assert.deepEqual(enterpriseMonthly("CAD"), { amount: 5000, currency: "CAD" });
  assert.deepEqual(enterpriseMonthly("USD"), { amount: 3600, currency: "USD" });
  assert.deepEqual(enterpriseMonthly("CNY"), { amount: 3600, currency: "USD" });
  assert.deepEqual(enterpriseMonthly("CAD", 2), { amount: 2500, currency: "CAD" });
  assert.deepEqual(enterpriseMonthly("USD", 2), { amount: 1800, currency: "USD" });
});
