/**
 * MeterMonitor - Node Acceptance Test Runner
 * Validates billing formulas, validations, and analytics directly via Node.js
 */
import { calculateBill, validateReadings, validateTariff, formatCurrency } from '../js/services/billingEngine.js';
import { computeAnalytics, aggregateMonthlyConsumption, prepareDailyChartData } from '../js/services/analyticsEngine.js';
import { INITIAL_SEED_DATA } from '../js/data/seedData.js';

console.log('🧪 Starting MeterMonitor Test Runner...\n');

let passCount = 0;
let failCount = 0;

function assert(description, condition, actual = '', expected = '') {
  if (condition) {
    console.log(`  ✅ PASS: ${description}`);
    passCount++;
  } else {
    console.error(`  ❌ FAIL: ${description}`);
    if (actual !== '' || expected !== '') {
      console.error(`     Expected: ${expected}`);
      console.error(`     Actual:   ${actual}`);
    }
    failCount++;
  }
}

// 1. Math Benchmark Test (PRD Section 17.2 & 24)
console.log('--- Test Suite 1: PRD 17.2 Benchmark Math (1200 -> 1450 kWh) ---');
const bill = calculateBill({
  previousReading: 1200,
  currentReading: 1450,
  ratePerUnit: 6,
  fixedCharge: 50,
  taxPercentage: 5
});

assert('Units consumed == 250 kWh', bill.unitsConsumed === 250, bill.unitsConsumed, 250);
assert('Energy charge == ₹1,500.00', bill.energyCharge === 1500, bill.energyCharge, 1500);
assert('Subtotal == ₹1,550.00', bill.subtotal === 1550, bill.subtotal, 1550);
assert('Tax (5%) == ₹77.50', bill.tax === 77.5, bill.tax, 77.5);
assert('Total bill == ₹1,627.50', bill.totalAmount === 1627.5, bill.totalAmount, 1627.5);
assert('Formatted total string matches ₹1,627.50', formatCurrency(bill.totalAmount) === '₹1,627.50', formatCurrency(bill.totalAmount), '₹1,627.50');

// 2. Reading Validation Tests
console.log('\n--- Test Suite 2: Reading Validation & Constraints ---');
const v1 = validateReadings(1200, 1100);
assert('Blocks current < previous', v1.valid === false && v1.error.includes('Current reading cannot be less than the previous reading'));

const v2 = validateReadings(-50, 100);
assert('Blocks negative readings', v2.valid === false && v2.error.includes('cannot be negative'));

const v3 = validateReadings('', 100);
assert('Blocks empty readings', v3.valid === false && v3.error.includes('Please enter both meter readings'));

const v4 = validateReadings(100, 100);
assert('Allows zero delta (current == previous)', v4.valid === true);

// 3. Tariff Validation Tests
console.log('\n--- Test Suite 3: Tariff Validation ---');
const t1 = validateTariff({ ratePerUnit: 0, fixedCharge: 50, taxPercentage: 5 });
assert('Blocks tariff rate == 0', t1.valid === false && t1.error.includes('greater than zero'));

const t2 = validateTariff({ ratePerUnit: -2, fixedCharge: 50, taxPercentage: 5 });
assert('Blocks negative tariff rate', t2.valid === false);

const t3 = validateTariff({ ratePerUnit: 6, fixedCharge: -10, taxPercentage: 5 });
assert('Blocks negative fixed charge', t3.valid === false);

const t4 = validateTariff({ ratePerUnit: 6, fixedCharge: 50, taxPercentage: 110 });
assert('Blocks tax percentage > 100', t4.valid === false);

// 4. Analytics & Anomaly Detection Tests
console.log('\n--- Test Suite 4: Consumption Analytics & Anomaly Detection ---');
const mtr1Readings = INITIAL_SEED_DATA.readings.filter(r => r.meterId === 'MTR001');
const analytics = computeAnalytics(mtr1Readings, 20);

assert('Calculates total consumption > 0', analytics.totalUnits > 0, analytics.totalUnits);
assert('Identifies anomaly spikes >= 20 kWh', analytics.hasAnomaly === true);
assert('Identifies spike on 2026-09-12 (28 kWh) and 2026-09-13 (32 kWh)', analytics.highConsumptionCount >= 2);
assert('Peak day for MTR001 is 32 kWh', analytics.highestDay.unitsConsumed === 32);
assert('MTR002 has seeded readings', INITIAL_SEED_DATA.readings.some(r => r.meterId === 'MTR002'));
assert('MTR003 has seeded readings', INITIAL_SEED_DATA.readings.some(r => r.meterId === 'MTR003'));

// 5. Chart.js Data Preparation Tests
console.log('\n--- Test Suite 5: Chart.js Dataset Preparation ---');
const chartData = prepareDailyChartData(mtr1Readings, 20);
assert('Chart has labels for all days', chartData.labels.length === mtr1Readings.length);
assert('Chart sets amber warning color (#F59E0B) for spikes >= 20 kWh', chartData.datasets[0].backgroundColor.includes('#F59E0B'));
assert('Chart sets blue color (#2563EB) for normal days', chartData.datasets[0].backgroundColor.includes('#2563EB'));

// Summary
console.log('\n========================================');
console.log(`TOTAL: ${passCount + failCount} | PASSED: ${passCount} | FAILED: ${failCount}`);
console.log('========================================');

if (failCount > 0) {
  process.exit(1);
}

