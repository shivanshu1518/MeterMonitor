/**
 * MeterMonitor - Bill Calculator View
 * Calculates estimated bills with transparent breakdown and validation.
 * Compliant with PRD Journey 2, Section 6.1-B, 17.2 & 24.
 */
import { storage } from '../services/storage.js';
import { calculateBill, formatCurrency, validateReadings } from '../services/billingEngine.js';

export function renderCalculator(container, { currentUser, activeCustomer, activeMeter, onNavigate, showToast }) {
  const tariff = storage.getTariff();
  const settings = storage.getSettings();

  container.innerHTML = `
    <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
      <div>
        <h2 class="h4 mb-1 fw-bold text-dark">Automated Bill Calculator</h2>
        <p class="text-muted small mb-0">Estimate your electricity bill in under 30 seconds using configured tariff rates.</p>
      </div>
      <div>
        <button class="btn btn-outline-primary btn-sm" id="btn-load-prd-benchmark">
          <i class="bi bi-magic me-1"></i>Load PRD Test Case (1200 &rarr; 1450)
        </button>
      </div>
    </div>

    <div class="row g-4">
      <!-- Calculator Input Form -->
      <div class="col-12 col-lg-6">
        <div class="dashboard-card p-4">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <h3 class="h6 fw-bold mb-0">Enter Meter Readings</h3>
            <span class="badge bg-light text-muted border">Meter ID: ${activeMeter.meterId}</span>
          </div>

          <div id="calculator-alert-box" class="d-none alert alert-danger py-2 small mb-3"></div>

          <form id="bill-calc-form">
            <div class="mb-3">
              <label for="calc-billing-period" class="form-label small fw-semibold">Billing Period</label>
              <select class="form-select" id="calc-billing-period" required>
                <option value="October 2026" selected>October 2026</option>
                <option value="September 2026">September 2026</option>
                <option value="August 2026">August 2026</option>
                <option value="November 2026">November 2026</option>
              </select>
            </div>

            <div class="row g-3 mb-3">
              <div class="col-6">
                <label for="calc-prev-reading" class="form-label small fw-semibold">Previous Reading (kWh)</label>
                <input type="number" step="any" class="form-control" id="calc-prev-reading" value="${activeMeter.previousReading}" required min="0">
                <div class="form-text small">Start of billing cycle</div>
              </div>
              <div class="col-6">
                <label for="calc-curr-reading" class="form-label small fw-semibold">Current Reading (kWh)</label>
                <input type="number" step="any" class="form-control" id="calc-curr-reading" value="${activeMeter.currentReading}" required min="0">
                <div class="form-text small">Latest meter index</div>
              </div>
            </div>

            <div class="bg-light p-3 rounded-3 mb-3 border">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="small fw-bold text-dark">Active Tariff Rules</span>
                <span class="badge bg-primary">${tariff.tariffName}</span>
              </div>
              <div class="row text-center g-2 small">
                <div class="col-4 border-end">
                  <div class="text-muted">Energy Rate</div>
                  <div class="fw-bold text-primary">${formatCurrency(tariff.ratePerUnit, settings.currencySymbol)}/kWh</div>
                </div>
                <div class="col-4 border-end">
                  <div class="text-muted">Fixed Fee</div>
                  <div class="fw-bold">${formatCurrency(tariff.fixedCharge, settings.currencySymbol)}</div>
                </div>
                <div class="col-4">
                  <div class="text-muted">Tax Rate</div>
                  <div class="fw-bold">${tariff.taxPercentage}%</div>
                </div>
              </div>
            </div>

            <div class="d-grid gap-2">
              <button type="submit" class="btn btn-primary py-2 fw-semibold">
                <i class="bi bi-calculator me-1"></i>Calculate Estimated Bill
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Result Breakdown Card -->
      <div class="col-12 col-lg-6">
        <div class="dashboard-card p-4 h-100 d-flex flex-column justify-content-between" id="bill-result-panel">
          <div>
            <div class="d-flex justify-content-between align-items-center mb-3">
              <h3 class="h6 fw-bold mb-0">Calculation Breakdown</h3>
              <span class="badge bg-success-subtle text-success border border-success-subtle" id="result-status-badge">Ready</span>
            </div>

            <div id="result-empty-state" class="text-center py-5 text-muted">
              <i class="bi bi-receipt fs-1 text-secondary opacity-50 mb-2"></i>
              <p class="mb-0">Fill in your meter readings and click <strong>Calculate Estimated Bill</strong> to generate your itemized charge breakdown.</p>
            </div>

            <div id="result-content" class="d-none">
              <div class="bg-light p-3 rounded-3 mb-3 border">
                <div class="d-flex justify-content-between align-items-center mb-1">
                  <span class="text-muted small">Customer Name:</span>
                  <span class="fw-bold small text-dark">${activeCustomer.name} (${activeCustomer.customerId})</span>
                </div>
                <div class="d-flex justify-content-between align-items-center mb-1">
                  <span class="text-muted small">Billing Period:</span>
                  <span class="fw-bold small text-primary" id="res-period">-</span>
                </div>
                <div class="d-flex justify-content-between align-items-center">
                  <span class="text-muted small">Meter ID:</span>
                  <span class="fw-bold small text-dark">${activeMeter.meterId}</span>
                </div>
              </div>

              <div class="bill-line-item">
                <span class="text-muted">Units Consumed (<span id="res-curr">0</span> - <span id="res-prev">0</span>):</span>
                <span class="fw-bold text-dark"><span id="res-units">0</span> kWh</span>
              </div>
              <div class="bill-line-item">
                <span class="text-muted">Energy Charges (<span id="res-units-copy">0</span> units &times; ${formatCurrency(tariff.ratePerUnit, settings.currencySymbol)}):</span>
                <span class="fw-semibold text-dark" id="res-energy-charge">₹0.00</span>
              </div>
              <div class="bill-line-item">
                <span class="text-muted">Fixed Service Charges:</span>
                <span class="fw-semibold text-dark" id="res-fixed-charge">₹0.00</span>
              </div>
              <div class="bill-line-item">
                <span class="text-muted">Subtotal (Energy + Fixed):</span>
                <span class="fw-semibold text-dark" id="res-subtotal">₹0.00</span>
              </div>
              <div class="bill-line-item">
                <span class="text-muted">Electricity Duty / Tax (${tariff.taxPercentage}% of Subtotal):</span>
                <span class="fw-semibold text-dark" id="res-tax">₹0.00</span>
              </div>
              <div class="bill-line-item total">
                <span class="text-dark">Total Estimated Bill:</span>
                <span class="text-primary" id="res-total">₹0.00</span>
              </div>
            </div>
          </div>

          <div id="result-actions" class="d-none mt-4 pt-3 border-top d-flex gap-2">
            <button class="btn btn-success flex-grow-1 py-2 fw-semibold" id="btn-save-bill">
              <i class="bi bi-save me-1"></i>Save to Billing History
            </button>
            <button class="btn btn-outline-secondary py-2" id="btn-print-bill" title="Print Invoice">
              <i class="bi bi-printer"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  let currentCalculation = null;

  const form = container.querySelector('#bill-calc-form');
  const alertBox = container.querySelector('#calculator-alert-box');
  const resPeriod = container.querySelector('#res-period');
  const resPrev = container.querySelector('#res-prev');
  const resCurr = container.querySelector('#res-curr');
  const resUnits = container.querySelector('#res-units');
  const resUnitsCopy = container.querySelector('#res-units-copy');
  const resEnergy = container.querySelector('#res-energy-charge');
  const resFixed = container.querySelector('#res-fixed-charge');
  const resSubtotal = container.querySelector('#res-subtotal');
  const resTax = container.querySelector('#res-tax');
  const resTotal = container.querySelector('#res-total');
  const emptyState = container.querySelector('#result-empty-state');
  const resultContent = container.querySelector('#result-content');
  const resultActions = container.querySelector('#result-actions');

  function showError(msg) {
    alertBox.textContent = msg;
    alertBox.classList.remove('d-none');
  }

  function hideError() {
    alertBox.classList.add('d-none');
    alertBox.textContent = '';
  }

  function runCalculation() {
    hideError();
    const prev = container.querySelector('#calc-prev-reading').value;
    const curr = container.querySelector('#calc-curr-reading').value;
    const period = container.querySelector('#calc-billing-period').value;

    const validation = validateReadings(prev, curr);
    if (!validation.valid) {
      showError(validation.error);
      emptyState.classList.remove('d-none');
      resultContent.classList.add('d-none');
      resultActions.classList.add('d-none');
      return;
    }

    try {
      const calc = calculateBill({
        previousReading: prev,
        currentReading: curr,
        ratePerUnit: tariff.ratePerUnit,
        fixedCharge: tariff.fixedCharge,
        taxPercentage: tariff.taxPercentage
      });

      currentCalculation = {
        ...calc,
        billingPeriod: period,
        customerId: activeCustomer.customerId,
        meterId: activeMeter.meterId
      };

      // Populate UI
      resPeriod.textContent = period;
      resPrev.textContent = calc.previousReading;
      resCurr.textContent = calc.currentReading;
      resUnits.textContent = calc.unitsConsumed;
      resUnitsCopy.textContent = calc.unitsConsumed;
      resEnergy.textContent = formatCurrency(calc.energyCharge, settings.currencySymbol);
      resFixed.textContent = formatCurrency(calc.fixedCharge, settings.currencySymbol);
      resSubtotal.textContent = formatCurrency(calc.subtotal, settings.currencySymbol);
      resTax.textContent = formatCurrency(calc.tax, settings.currencySymbol);
      resTotal.textContent = formatCurrency(calc.totalAmount, settings.currencySymbol);

      emptyState.classList.add('d-none');
      resultContent.classList.remove('d-none');
      resultActions.classList.remove('d-none');
      showToast('Bill calculated successfully!', 'success');
    } catch (err) {
      showError(err.message);
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    runCalculation();
  });

  // Load PRD Benchmark button: 1200 -> 1450 kWh
  container.querySelector('#btn-load-prd-benchmark')?.addEventListener('click', () => {
    container.querySelector('#calc-prev-reading').value = 1200;
    container.querySelector('#calc-curr-reading').value = 1450;
    container.querySelector('#calc-billing-period').value = 'September 2026';
    runCalculation();
  });

  // Save to Billing History
  container.querySelector('#btn-save-bill')?.addEventListener('click', () => {
    if (!currentCalculation) return;

    const billId = `BILL${Date.now().toString().slice(-4)}`;
    const billRecord = {
      billId,
      customerId: currentCalculation.customerId,
      meterId: currentCalculation.meterId,
      billingPeriod: currentCalculation.billingPeriod,
      previousReading: currentCalculation.previousReading,
      currentReading: currentCalculation.currentReading,
      unitsConsumed: currentCalculation.unitsConsumed,
      energyCharge: currentCalculation.energyCharge,
      fixedCharge: currentCalculation.fixedCharge,
      tax: currentCalculation.tax,
      totalAmount: currentCalculation.totalAmount,
      status: 'Generated',
      generatedDate: new Date().toISOString().split('T')[0]
    };

    storage.saveBill(billRecord);
    onNavigate('billing-history');
    showToast(`Bill ${billId} saved to history successfully!`, 'success');
  });

  // Print Bill
  container.querySelector('#btn-print-bill')?.addEventListener('click', () => {
    window.print();
  });
}

