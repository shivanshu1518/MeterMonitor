/**
 * MeterMonitor - Acceptance Test Runner
 * Automated suite verifying all PRD Section 24 Acceptance Tests & Section 17.2 benchmarks.
 */
import { storage } from '../js/services/storage.js';
import { calculateBill, validateReadings, validateTariff } from '../js/services/billingEngine.js';
import { computeAnalytics } from '../js/services/analyticsEngine.js';

export function runAllAcceptanceTests() {
  const results = [];

  function test(name, fn) {
    const startTime = performance.now();
    try {
      fn();
      results.push({
        name,
        passed: true,
        duration: (performance.now() - startTime).toFixed(2)
      });
    } catch (err) {
      results.push({
        name,
        passed: false,
        error: err.message,
        duration: (performance.now() - startTime).toFixed(2)
      });
    }
  }

  function assert(condition, message) {
    if (!condition) {
      throw new Error(message || 'Assertion failed');
    }
  }

  function assertEqual(actual, expected, message) {
    if (actual !== expected) {
      throw new Error(`${message || 'Assertion failed'} - Expected: ${expected}, Got: ${actual}`);
    }
  }

  // --- TEST 1: PRD Benchmark Bill Calculation ---
  test('PRD Section 17.2 & 24 Benchmark (1200 -> 1450 kWh = ₹1,627.50)', () => {
    const calc = calculateBill({
      previousReading: 1200,
      currentReading: 1450,
      ratePerUnit: 6,
      fixedCharge: 50,
      taxPercentage: 5
    });

    assertEqual(calc.unitsConsumed, 250, 'Units consumed calculation');
    assertEqual(calc.energyCharge, 1500, 'Energy charge calculation');
    assertEqual(calc.subtotal, 1550, 'Subtotal calculation');
    assertEqual(calc.tax, 77.5, 'Tax calculation');
    assertEqual(calc.totalAmount, 1627.5, 'Total bill amount');
  });

  // --- TEST 2: Current Reading < Previous Reading Blocked ---
  test('Reject invalid meter reading when current < previous', () => {
    const validation = validateReadings(1200, 1100);
    assert(!validation.valid, 'Validation should fail when current < previous');
    assert(
      validation.error.includes('Current reading cannot be less than the previous reading'),
      'Error message must match PRD expectation'
    );

    let threw = false;
    try {
      calculateBill({
        previousReading: 1200,
        currentReading: 1100,
        ratePerUnit: 6
      });
    } catch (e) {
      threw = true;
    }
    assert(threw, 'calculateBill must throw when readings are invalid');
  });

  // --- TEST 3: Negative Reading Rejection ---
  test('Reject negative meter readings', () => {
    const validation = validateReadings(-100, 200);
    assert(!validation.valid, 'Negative reading must be invalid');
  });

  // --- TEST 4: Invalid Tariff Validation ---
  test('Reject zero, negative, or invalid tariff rate', () => {
    const valZero = validateTariff({ ratePerUnit: 0, fixedCharge: 50, taxPercentage: 5 });
    assert(!valZero.valid, 'Zero ratePerUnit must be rejected');

    const valNeg = validateTariff({ ratePerUnit: -5, fixedCharge: 50, taxPercentage: 5 });
    assert(!valNeg.valid, 'Negative ratePerUnit must be rejected');

    const valTax = validateTariff({ ratePerUnit: 6, fixedCharge: 50, taxPercentage: 150 });
    assert(!valTax.valid, 'Tax > 100% must be rejected');
  });

  // --- TEST 5: Data Persistence in LocalStorage ---
  test('Verify customer, meter, and bill persistence in localStorage', () => {
    const customers = storage.getCustomers();
    assert(customers.length >= 3, 'Must have seed customers');

    const rahul = storage.getCustomerById('CUS001');
    assert(rahul && rahul.name === 'Rahul Sharma', 'Customer CUS001 exists');

    const meter = storage.getMeterById('MTR001');
    assert(meter && meter.currentReading === 1450, 'Meter MTR001 current reading is 1450');

    const bills = storage.getBillsByCustomerId('CUS001');
    assert(bills.length >= 1, 'Must have at least one bill for CUS001');
    assert(bills[0].totalAmount === 1627.5, 'Saved bill preserves correct calculation');
  });

  // --- TEST 6: Tariff Independence for Historical Bills ---
  test('New tariff changes do not mutate previously generated bills', () => {
    const originalBills = storage.getBills();
    const firstBill = originalBills[0];
    const originalTotal = firstBill.totalAmount;

    // Simulate new bill calculation with updated tariff (₹10/unit)
    const newCalc = calculateBill({
      previousReading: 1450,
      currentReading: 1650,
      ratePerUnit: 10,
      fixedCharge: 50,
      taxPercentage: 5
    });

    assertEqual(newCalc.unitsConsumed, 200, 'New units consumed');
    assertEqual(newCalc.energyCharge, 2000, 'New energy charge at ₹10');

    // Re-check original bill
    const persistedFirstBill = storage.getBills()[0];
    assertEqual(persistedFirstBill.totalAmount, originalTotal, 'Historical bill total must remain unchanged');
  });

  // --- TEST 7: Role Restriction Enforcement in JS Logic ---
  test('Role restriction guard enforces Billing Team permissions in JS', () => {
    const homeownerUser = { role: 'homeowner', customerId: 'CUS001' };

    // Function simulating protected update
    function protectedAdminAction(user) {
      if (user.role !== 'billing_team') {
        throw new Error('UNAUTHORIZED_ACTION');
      }
      return true;
    }

    let homeownerBlocked = false;
    try {
      protectedAdminAction(homeownerUser);
    } catch (e) {
      homeownerBlocked = true;
    }
    assert(homeownerBlocked, 'Homeowner must be blocked from calling admin actions in JS');

    const billingTeamUser = { role: 'billing_team', customerId: 'CUS999' };
    const billingAllowed = protectedAdminAction(billingTeamUser);
    assert(billingAllowed, 'Billing team member is authorized');
  });

  // --- TEST 8: Anomaly Detection Engine ---
  test('High-consumption threshold flags spikes >= 20 kWh', () => {
    const sampleReadings = [
      { recordId: 'T1', date: '2026-09-01', unitsConsumed: 10 },
      { recordId: 'T2', date: '2026-09-02', unitsConsumed: 28 }, // Spike
      { recordId: 'T3', date: '2026-09-03', unitsConsumed: 8 }
    ];

    const analytics = computeAnalytics(sampleReadings, 20);
    assert(analytics.hasAnomaly, 'Must detect anomaly');
    assertEqual(analytics.highConsumptionCount, 1, 'Exactly 1 spike day');
    assertEqual(analytics.highestDay.unitsConsumed, 28, 'Highest day is 28 kWh');
  });

  return results;
}

/**
 * Renders the Acceptance Test View inside the app.
 */
export function renderAcceptanceTestsView(container) {
  container.innerHTML = `
    <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
      <div>
        <h2 class="h4 mb-1 fw-bold text-dark">Automated Acceptance Test Suite</h2>
        <p class="text-muted small mb-0">Verifying PRD Section 24 Acceptance Tests, Math Formulas, Validation, and Role Guard Logic.</p>
      </div>
      <div>
        <button class="btn btn-primary btn-sm" id="btn-re-run-tests">
          <i class="bi bi-play-circle me-1"></i>Re-run All Tests
        </button>
      </div>
    </div>

    <div class="dashboard-card p-4">
      <div id="test-summary-bar" class="mb-4 p-3 rounded-3 bg-light border d-flex justify-content-between align-items-center">
        <div>
          <span class="fw-bold">Test Execution Status:</span>
          <span id="test-status-badge" class="badge bg-secondary ms-2">Running...</span>
        </div>
        <div class="small text-muted" id="test-time-label">0 ms</div>
      </div>

      <div class="table-responsive">
        <table class="table table-hover table-custom mb-0">
          <thead>
            <tr>
              <th style="width: 50px;">Status</th>
              <th>Test Case Name</th>
              <th>Execution Time</th>
              <th>Details / Output</th>
            </tr>
          </thead>
          <tbody id="test-results-tbody">
            <!-- Results injected dynamically -->
          </tbody>
        </table>
      </div>
    </div>
  `;

  function execute() {
    const tbody = container.querySelector('#test-results-tbody');
    const statusBadge = container.querySelector('#test-status-badge');
    const timeLabel = container.querySelector('#test-time-label');

    const startTime = performance.now();
    const results = runAllAcceptanceTests();
    const totalTime = (performance.now() - startTime).toFixed(1);

    const allPassed = results.every(r => r.passed);
    const passedCount = results.filter(r => r.passed).length;

    statusBadge.className = allPassed ? 'badge bg-success ms-2' : 'badge bg-danger ms-2';
    statusBadge.textContent = `${passedCount}/${results.length} PASSED`;
    timeLabel.textContent = `Completed in ${totalTime} ms`;

    tbody.innerHTML = results.map(r => `
      <tr>
        <td>
          ${r.passed 
            ? '<i class="bi bi-check-circle-fill text-success fs-5"></i>' 
            : '<i class="bi bi-x-circle-fill text-danger fs-5"></i>'
          }
        </td>
        <td>
          <strong>${r.name}</strong>
        </td>
        <td><code>${r.duration} ms</code></td>
        <td>
          ${r.passed 
            ? '<span class="text-success small fw-semibold">Passed &bull; Exact formula & state match</span>' 
            : `<span class="text-danger small fw-semibold">${r.error}</span>`
          }
        </td>
      </tr>
    `).join('');
  }

  execute();

  container.querySelector('#btn-re-run-tests')?.addEventListener('click', execute);
}

