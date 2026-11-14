/**
 * MeterMonitor - Admin View Component (Utility Billing Team Portal)
 * Customer Management, Meter Readings Updates, and Tariff Configuration.
 * Compliant with PRD Section 6.1-D, 8, 9 & 22 (Implementation Clarifications).
 */
import { storage } from '../services/storage.js';
import { validateReadings, validateTariff, formatCurrency } from '../services/billingEngine.js';

/**
 * Enforces role check in JavaScript application logic.
 * PRD Clarification 22: "Role-based restrictions must be implemented in the application logic, not merely by hiding frontend buttons."
 */
function assertBillingTeamRole(currentUser) {
  if (!currentUser || currentUser.role !== 'billing_team') {
    throw new Error('UNAUTHORIZED_ACTION: Only authorized utility billing team members may perform this action.');
  }
}

/**
 * Renders Customer Management & Meter Readings for Billing Team.
 */
export function renderCustomerManagement(container, { currentUser, onNavigate, showToast, openMeterModal }) {
  assertBillingTeamRole(currentUser);

  const customers = storage.getCustomers().filter(c => c.role !== 'billing_team');
  const meters = storage.getMeters();
  const settings = storage.getSettings();

  container.innerHTML = `
    <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
      <div>
        <h2 class="h4 mb-1 fw-bold text-dark">Customer & Meter Management</h2>
        <p class="text-muted small mb-0">Authorized Billing Team Operations &bull; Maintain customer accounts and update smart meter readings.</p>
      </div>
      <div>
        <button class="btn btn-outline-primary btn-sm" id="btn-goto-tariffs">
          <i class="bi bi-sliders me-1"></i>Manage Tariff Rules
        </button>
      </div>
    </div>

    <!-- Search Bar -->
    <div class="dashboard-card p-3 mb-4">
      <div class="row g-2 align-items-center">
        <div class="col-12 col-md-6">
          <div class="input-group input-group-sm">
            <span class="input-group-text bg-white"><i class="bi bi-search"></i></span>
            <input type="text" class="form-control" id="customer-search-input" placeholder="Search by customer name, ID, or meter ID...">
          </div>
        </div>
        <div class="col-12 col-md-6 text-md-end">
          <span class="text-muted small" id="customer-count-label">Showing ${customers.length} customer account(s)</span>
        </div>
      </div>
    </div>

    <!-- Customers & Meters Table -->
    <div class="dashboard-card p-4">
      <div class="table-responsive">
        <table class="table table-hover table-custom mb-0">
          <thead>
            <tr>
              <th>Customer ID</th>
              <th>Customer Name</th>
              <th>Service Address</th>
              <th>Associated Meter</th>
              <th>Previous Reading</th>
              <th>Current Reading</th>
              <th>Net Units</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody id="customers-table-body">
            <!-- Injected dynamically -->
          </tbody>
        </table>
      </div>

      <div id="customers-empty-state" class="d-none text-center py-5 text-muted">
        <i class="bi bi-person-x fs-1 opacity-50 mb-2"></i>
        <p class="mb-0">No matching customer or meter records found.</p>
      </div>
    </div>

    <!-- Update Meter Reading Modal -->
    <div class="modal fade" id="meterUpdateModal" tabindex="-1" aria-labelledby="meterUpdateModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 shadow">
          <div class="modal-header border-bottom">
            <h5 class="modal-title fw-bold" id="meterUpdateModalLabel">Update Smart Meter Reading</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <form id="meter-update-form">
            <div class="modal-body p-4">
              <div id="modal-alert-box" class="alert alert-danger py-2 small d-none mb-3"></div>

              <div class="mb-3">
                <label class="form-label small fw-semibold text-muted">Meter Identifier</label>
                <input type="text" class="form-control" id="modal-meter-id" readonly>
              </div>

              <div class="mb-3">
                <label class="form-label small fw-semibold text-muted">Customer Account</label>
                <input type="text" class="form-control" id="modal-customer-name" readonly>
              </div>

              <div class="row g-3 mb-3">
                <div class="col-6">
                  <label for="modal-prev-reading" class="form-label small fw-semibold">Previous (kWh)</label>
                  <input type="number" step="any" class="form-control" id="modal-prev-reading" required min="0">
                </div>
                <div class="col-6">
                  <label for="modal-curr-reading" class="form-label small fw-semibold">Current (kWh)</label>
                  <input type="number" step="any" class="form-control" id="modal-curr-reading" required min="0">
                </div>
              </div>

              <div class="mb-3">
                <label for="modal-reading-date" class="form-label small fw-semibold">Reading Timestamp / Date</label>
                <input type="date" class="form-control" id="modal-reading-date" required>
              </div>
            </div>
            <div class="modal-footer border-top">
              <button type="button" class="btn btn-outline-secondary btn-sm" data-bs-dismiss="modal">Cancel</button>
              <button type="submit" class="btn btn-primary btn-sm">
                <i class="bi bi-check2-circle me-1"></i>Save Reading
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `;

  const tbody = container.querySelector('#customers-table-body');
  const emptyState = container.querySelector('#customers-empty-state');
  const searchInput = container.querySelector('#customer-search-input');
  const countLabel = container.querySelector('#customer-count-label');
  const updateModalEl = document.getElementById('meterUpdateModal');
  const modalAlertBox = container.querySelector('#modal-alert-box');
  const meterUpdateForm = container.querySelector('#meter-update-form');

  let bsModalInstance = null;
  if (window.bootstrap && window.bootstrap.Modal && updateModalEl) {
    bsModalInstance = new window.bootstrap.Modal(updateModalEl);
  }

  function renderRows(list) {
    countLabel.textContent = `Showing ${list.length} customer account(s)`;

    if (list.length === 0) {
      tbody.innerHTML = '';
      emptyState.classList.remove('d-none');
      return;
    }

    emptyState.classList.add('d-none');
    tbody.innerHTML = list.map(c => {
      const m = meters.find(meter => meter.meterId === c.meterId) || {};
      const delta = (m.currentReading || 0) - (m.previousReading || 0);

      return `
        <tr>
          <td><code>${c.customerId}</code></td>
          <td><strong>${c.name}</strong></td>
          <td class="small text-muted">${c.address}</td>
          <td><span class="badge bg-light text-dark border">${c.meterId}</span></td>
          <td>${m.previousReading ?? 0} kWh</td>
          <td><strong class="text-primary">${m.currentReading ?? 0} kWh</strong></td>
          <td><span class="badge ${delta > 200 ? 'bg-warning text-dark' : 'bg-light text-dark border'}">${delta} kWh</span></td>
          <td>
            <button class="btn btn-sm btn-outline-primary btn-open-update-modal" data-meter-id="${c.meterId}">
              <i class="bi bi-pencil me-1"></i>Update Meter
            </button>
          </td>
        </tr>
      `;
    }).join('');

    tbody.querySelectorAll('.btn-open-update-modal').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const mId = e.currentTarget.getAttribute('data-meter-id');
        openModalForMeter(mId);
      });
    });
  }

  function filterCustomers() {
    const q = searchInput.value.toLowerCase().trim();
    const filtered = customers.filter(c =>
      c.name.toLowerCase().includes(q) ||
      c.customerId.toLowerCase().includes(q) ||
      c.meterId.toLowerCase().includes(q) ||
      c.address.toLowerCase().includes(q)
    );
    renderRows(filtered);
  }

  searchInput.addEventListener('input', filterCustomers);

  // Initial render
  renderRows(customers);

  function openModalForMeter(meterId) {
    const meter = storage.getMeterById(meterId);
    if (!meter) return;
    const cust = storage.getCustomerById(meter.customerId);

    modalAlertBox.classList.add('d-none');
    container.querySelector('#modal-meter-id').value = meter.meterId;
    container.querySelector('#modal-customer-name').value = cust ? `${cust.name} (${cust.customerId})` : meter.customerId;
    container.querySelector('#modal-prev-reading').value = meter.previousReading;
    container.querySelector('#modal-curr-reading').value = meter.currentReading;
    container.querySelector('#modal-reading-date').value = meter.readingDate || new Date().toISOString().split('T')[0];

    if (bsModalInstance) {
      bsModalInstance.show();
    }
  }

  // Handle Form Submission
  meterUpdateForm.addEventListener('submit', (e) => {
    e.preventDefault();
    assertBillingTeamRole(currentUser); // Hard Role Check

    const mId = container.querySelector('#modal-meter-id').value;
    const prev = container.querySelector('#modal-prev-reading').value;
    const curr = container.querySelector('#modal-curr-reading').value;
    const date = container.querySelector('#modal-reading-date').value;

    const validation = validateReadings(prev, curr);
    if (!validation.valid) {
      modalAlertBox.textContent = validation.error;
      modalAlertBox.classList.remove('d-none');
      return;
    }

    const meter = storage.getMeterById(mId);
    if (meter) {
      meter.previousReading = Number(prev);
      meter.currentReading = Number(curr);
      meter.readingDate = date;
      storage.updateMeter(meter);

      // Add a corresponding consumption record log
      const delta = Number(curr) - Number(prev);
      storage.addReading({
        recordId: `CON${Date.now().toString().slice(-4)}`,
        meterId: mId,
        date: date,
        unitsConsumed: delta
      });

      if (bsModalInstance) {
        bsModalInstance.hide();
      }
      showToast(`Smart meter ${mId} reading updated successfully!`, 'success');
      // Re-render
      renderRows(storage.getCustomers().filter(c => c.role !== 'billing_team'));
    }
  });

  // Check if opened with pre-selected modal
  if (openMeterModal) {
    setTimeout(() => openModalForMeter(openMeterModal), 100);
  }

  container.querySelector('#btn-goto-tariffs')?.addEventListener('click', () => onNavigate('admin-tariffs'));
}

/**
 * Renders Tariff Configuration View for Billing Team.
 */
export function renderTariffSettings(container, { currentUser, showToast }) {
  assertBillingTeamRole(currentUser);

  const tariff = storage.getTariff();
  const settings = storage.getSettings();

  container.innerHTML = `
    <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
      <div>
        <h2 class="h4 mb-1 fw-bold text-dark">Tariff Configuration & Rules</h2>
        <p class="text-muted small mb-0">Authorized Utility Operations &bull; Configure per-unit energy charges, fixed connection fees, and electricity taxes.</p>
      </div>
      <div>
        <button class="btn btn-outline-danger btn-sm" id="btn-reset-tariff">
          <i class="bi bi-arrow-counterclockwise me-1"></i>Reset to Standard Tariff (₹6/unit)
        </button>
      </div>
    </div>

    <div class="row g-4 justify-content-center">
      <div class="col-12 col-md-8 col-lg-6">
        <div class="dashboard-card p-4">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <h3 class="h6 fw-bold mb-0">Active Tariff Parameters</h3>
            <span class="badge bg-primary" id="tariff-badge-name">${tariff.tariffName}</span>
          </div>

          <div id="tariff-alert-box" class="alert alert-danger py-2 small d-none mb-3"></div>

          <form id="tariff-config-form">
            <div class="mb-3">
              <label for="tariff-name" class="form-label small fw-semibold">Tariff Plan Name</label>
              <input type="text" class="form-control" id="tariff-name" value="${tariff.tariffName}" required>
            </div>

            <div class="mb-3">
              <label for="tariff-rate" class="form-label small fw-semibold">
                Per-Unit Energy Rate (${settings.currencySymbol} / kWh)
              </label>
              <div class="input-group">
                <span class="input-group-text">${settings.currencySymbol}</span>
                <input type="number" step="0.01" class="form-control" id="tariff-rate" value="${tariff.ratePerUnit}" required min="0.01">
              </div>
              <div class="form-text small">Rate applied per consumed kWh of electricity. Must be > 0.</div>
            </div>

            <div class="mb-3">
              <label for="tariff-fixed" class="form-label small fw-semibold">
                Monthly Fixed Charge (${settings.currencySymbol})
              </label>
              <div class="input-group">
                <span class="input-group-text">${settings.currencySymbol}</span>
                <input type="number" step="0.01" class="form-control" id="tariff-fixed" value="${tariff.fixedCharge}" required min="0">
              </div>
              <div class="form-text small">Fixed grid/connection maintenance surcharge.</div>
            </div>

            <div class="mb-4">
              <label for="tariff-tax" class="form-label small fw-semibold">
                Electricity Tax / Duty Percentage (%)
              </label>
              <div class="input-group">
                <input type="number" step="0.1" class="form-control" id="tariff-tax" value="${tariff.taxPercentage}" required min="0" max="100">
                <span class="input-group-text">%</span>
              </div>
              <div class="form-text small">Tax applied to (Energy Charge + Fixed Charge) subtotal.</div>
            </div>

            <div class="d-grid gap-2">
              <button type="submit" class="btn btn-primary py-2 fw-semibold">
                <i class="bi bi-save me-1"></i>Save Tariff Configuration
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Live Calculation Impact Simulation -->
      <div class="col-12 col-md-8 col-lg-6">
        <div class="dashboard-card p-4">
          <h3 class="h6 fw-bold mb-3">Live PRD Benchmark Simulation (250 kWh)</h3>
          <p class="text-muted small mb-3">See how saving these tariff rules affects a standard 250 kWh monthly consumption:</p>

          <div class="bg-light p-3 rounded-3 border mb-3">
            <div class="bill-line-item">
              <span>Sample Consumption:</span>
              <strong>250 kWh (1450 - 1200)</strong>
            </div>
            <div class="bill-line-item">
              <span>Energy Charge (<span id="sim-rate">₹6.00</span> &times; 250):</span>
              <span id="sim-energy">₹1,500.00</span>
            </div>
            <div class="bill-line-item">
              <span>Fixed Charge:</span>
              <span id="sim-fixed">₹50.00</span>
            </div>
            <div class="bill-line-item">
              <span>Subtotal:</span>
              <span id="sim-subtotal">₹1,550.00</span>
            </div>
            <div class="bill-line-item">
              <span>Tax (<span id="sim-tax-pct">5%</span>):</span>
              <span id="sim-tax">₹77.50</span>
            </div>
            <div class="bill-line-item total">
              <span>Simulated Total:</span>
              <span class="text-primary" id="sim-total">₹1,627.50</span>
            </div>
          </div>

          <div class="alert alert-info py-2 small mb-0">
            <i class="bi bi-info-circle me-1"></i><strong>PRD Rule 22:</strong> Changing tariff rules dynamically updates newly calculated bills, while historical generated bills safely preserve their original charges.
          </div>
        </div>
      </div>
    </div>
  `;

  const form = container.querySelector('#tariff-config-form');
  const alertBox = container.querySelector('#tariff-alert-box');
  const simRate = container.querySelector('#sim-rate');
  const simEnergy = container.querySelector('#sim-energy');
  const simFixed = container.querySelector('#sim-fixed');
  const simSubtotal = container.querySelector('#sim-subtotal');
  const simTaxPct = container.querySelector('#sim-tax-pct');
  const simTax = container.querySelector('#sim-tax');
  const simTotal = container.querySelector('#sim-total');

  function updateSimulation() {
    const rate = Number(container.querySelector('#tariff-rate').value) || 0;
    const fixed = Number(container.querySelector('#tariff-fixed').value) || 0;
    const taxPct = Number(container.querySelector('#tariff-tax').value) || 0;

    const units = 250;
    const energy = units * rate;
    const subtotal = energy + fixed;
    const tax = subtotal * (taxPct / 100);
    const total = subtotal + tax;

    simRate.textContent = formatCurrency(rate, settings.currencySymbol);
    simEnergy.textContent = formatCurrency(energy, settings.currencySymbol);
    simFixed.textContent = formatCurrency(fixed, settings.currencySymbol);
    simSubtotal.textContent = formatCurrency(subtotal, settings.currencySymbol);
    simTaxPct.textContent = `${taxPct}%`;
    simTax.textContent = formatCurrency(tax, settings.currencySymbol);
    simTotal.textContent = formatCurrency(total, settings.currencySymbol);
  }

  container.querySelector('#tariff-rate').addEventListener('input', updateSimulation);
  container.querySelector('#tariff-fixed').addEventListener('input', updateSimulation);
  container.querySelector('#tariff-tax').addEventListener('input', updateSimulation);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    assertBillingTeamRole(currentUser); // Hard Role Check

    const name = container.querySelector('#tariff-name').value.trim();
    const rate = container.querySelector('#tariff-rate').value;
    const fixed = container.querySelector('#tariff-fixed').value;
    const tax = container.querySelector('#tariff-tax').value;

    const validation = validateTariff({ ratePerUnit: rate, fixedCharge: fixed, taxPercentage: tax });
    if (!validation.valid) {
      alertBox.textContent = validation.error;
      alertBox.classList.remove('d-none');
      return;
    }

    alertBox.classList.add('d-none');
    const updatedTariff = {
      tariffId: tariff.tariffId || 'TAR001',
      tariffName: name || 'Custom Tariff',
      ratePerUnit: Number(rate),
      fixedCharge: Number(fixed),
      taxPercentage: Number(tax)
    };

    storage.saveTariff(updatedTariff);
    container.querySelector('#tariff-badge-name').textContent = updatedTariff.tariffName;
    showToast('Tariff configuration saved successfully!', 'success');
  });

  // Reset to default
  container.querySelector('#btn-reset-tariff')?.addEventListener('click', () => {
    assertBillingTeamRole(currentUser);
    const defaultTariff = {
      tariffId: 'TAR001',
      tariffName: 'Residential Standard',
      ratePerUnit: 6,
      fixedCharge: 50,
      taxPercentage: 5
    };
    storage.saveTariff(defaultTariff);
    container.querySelector('#tariff-name').value = defaultTariff.tariffName;
    container.querySelector('#tariff-rate').value = defaultTariff.ratePerUnit;
    container.querySelector('#tariff-fixed').value = defaultTariff.fixedCharge;
    container.querySelector('#tariff-tax').value = defaultTariff.taxPercentage;
    container.querySelector('#tariff-badge-name').textContent = defaultTariff.tariffName;
    updateSimulation();
    showToast('Tariff reset to standard Residential (₹6/unit, ₹50 fixed, 5% tax).', 'info');
  });
}

