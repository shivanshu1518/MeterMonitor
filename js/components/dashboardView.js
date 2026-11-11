/**
 * MeterMonitor - Dashboard View Component
 * Renders high-level overview for Homeowners & Billing Teams.
 * Compliant with PRD Section 6.1-C, 8 & 9.
 */
import { storage } from '../services/storage.js';
import { computeAnalytics } from '../services/analyticsEngine.js';
import { calculateBill, formatCurrency } from '../services/billingEngine.js';

export function renderDashboard(container, { currentUser, activeCustomer, activeMeter, onNavigate }) {
  const isBillingTeam = currentUser.role === 'billing_team';
  const settings = storage.getSettings();
  const tariff = storage.getTariff();
  const threshold = settings.highConsumptionThreshold || 20;

  if (!isBillingTeam) {
    // --- HOMEOWNER DASHBOARD ---
    const readings = storage.getReadingsByMeterId(activeMeter.meterId);
    const analytics = computeAnalytics(readings, threshold);

    // Calculate current estimated bill for latest period
    let estimatedBillAmount = 0;
    try {
      const calc = calculateBill({
        previousReading: activeMeter.previousReading,
        currentReading: activeMeter.currentReading,
        ratePerUnit: tariff.ratePerUnit,
        fixedCharge: tariff.fixedCharge,
        taxPercentage: tariff.taxPercentage
      });
      estimatedBillAmount = calc.totalAmount;
    } catch (e) {
      console.warn('Bill calc error:', e);
    }

    const unitsConsumed = Math.max(0, activeMeter.currentReading - activeMeter.previousReading);

    container.innerHTML = `
      <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h2 class="h4 mb-1 fw-bold text-dark">Welcome back, ${activeCustomer.name}</h2>
          <p class="text-muted small mb-0"><i class="bi bi-geo-alt me-1"></i>${activeCustomer.address} &bull; Meter ID: <strong>${activeMeter.meterId}</strong></p>
        </div>
        <div class="d-flex gap-2">
          <button class="btn btn-outline-primary btn-sm" id="btn-quick-analytics">
            <i class="bi bi-graph-up me-1"></i>Analytics
          </button>
          <button class="btn btn-primary btn-sm" id="btn-quick-calc">
            <i class="bi bi-calculator me-1"></i>Calculate Bill
          </button>
        </div>
      </div>

      ${analytics.hasAnomaly ? `
        <div class="alert-anomaly mb-4 d-flex align-items-center justify-content-between flex-wrap gap-2">
          <div class="d-flex align-items-center gap-2">
            <i class="bi bi-exclamation-triangle-fill fs-5 text-warning"></i>
            <div>
              <strong>High Energy Usage Alert:</strong>
              We detected ${analytics.highConsumptionCount} day(s) exceeding your ${threshold} kWh daily threshold.
            </div>
          </div>
          <button class="btn btn-warning btn-sm fw-semibold" id="btn-alert-view">Inspect Spikes</button>
        </div>
      ` : ''}

      <!-- Metric Cards -->
      <div class="row g-3 mb-4">
        <div class="col-12 col-sm-6 col-xl-3">
          <div class="dashboard-card stat-card">
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <div class="stat-label">Current Reading</div>
                <div class="stat-value text-primary">${activeMeter.currentReading} <small class="fs-6 text-muted">kWh</small></div>
                <span class="badge bg-light text-muted border">As of ${activeMeter.readingDate}</span>
              </div>
              <div class="stat-icon primary"><i class="bi bi-speedometer2"></i></div>
            </div>
          </div>
        </div>

        <div class="col-12 col-sm-6 col-xl-3">
          <div class="dashboard-card stat-card">
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <div class="stat-label">Units Consumed</div>
                <div class="stat-value text-dark">${unitsConsumed} <small class="fs-6 text-muted">kWh</small></div>
                <span class="badge bg-light text-muted border">Prev: ${activeMeter.previousReading} kWh</span>
              </div>
              <div class="stat-icon success"><i class="bi bi-lightning-charge-fill"></i></div>
            </div>
          </div>
        </div>

        <div class="col-12 col-sm-6 col-xl-3">
          <div class="dashboard-card stat-card">
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <div class="stat-label">Estimated Bill</div>
                <div class="stat-value text-success">${formatCurrency(estimatedBillAmount, settings.currencySymbol)}</div>
                <span class="badge bg-light text-muted border">Rate: ${formatCurrency(tariff.ratePerUnit, settings.currencySymbol)}/unit</span>
              </div>
              <div class="stat-icon warning"><i class="bi bi-receipt"></i></div>
            </div>
          </div>
        </div>

        <div class="col-12 col-sm-6 col-xl-3">
          <div class="dashboard-card stat-card">
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <div class="stat-label">Daily Average</div>
                <div class="stat-value text-secondary">${analytics.averageDailyUnits} <small class="fs-6 text-muted">kWh/day</small></div>
                <span class="badge bg-light text-muted border">${analytics.dailyTrend.length} days tracked</span>
              </div>
              <div class="stat-icon primary"><i class="bi bi-calendar3"></i></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Action Panels -->
      <div class="row g-3">
        <div class="col-12 col-lg-8">
          <div class="dashboard-card p-4">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <h3 class="h6 fw-bold mb-0">Recent Consumption Snapshot</h3>
              <a href="#" class="text-primary small text-decoration-none fw-semibold" id="link-full-analytics">Open Analytics &rarr;</a>
            </div>
            <p class="text-muted small">Daily electricity usage over recent cycle days. Amber bars indicate unusually high energy consumption.</p>
            <div class="chart-container" style="height: 260px;">
              <canvas id="dashboard-mini-chart"></canvas>
            </div>
          </div>
        </div>

        <div class="col-12 col-lg-4">
          <div class="dashboard-card p-4 d-flex flex-column justify-content-between">
            <div>
              <h3 class="h6 fw-bold mb-3">Quick Bill Estimator</h3>
              <p class="text-muted small mb-3">Calculate in under 30 seconds using active tariff rules.</p>
              
              <div class="bg-light p-3 rounded-3 mb-3 border">
                <div class="d-flex justify-content-between small text-muted mb-1">
                  <span>Consumption delta:</span>
                  <span class="fw-semibold text-dark">${unitsConsumed} kWh</span>
                </div>
                <div class="d-flex justify-content-between small text-muted mb-1">
                  <span>Fixed Charges:</span>
                  <span class="fw-semibold text-dark">${formatCurrency(tariff.fixedCharge, settings.currencySymbol)}</span>
                </div>
                <div class="d-flex justify-content-between small text-muted">
                  <span>Tax (${tariff.taxPercentage}%):</span>
                  <span class="fw-semibold text-dark">${formatCurrency((unitsConsumed * tariff.ratePerUnit + tariff.fixedCharge) * (tariff.taxPercentage / 100), settings.currencySymbol)}</span>
                </div>
                <hr class="my-2">
                <div class="d-flex justify-content-between fw-bold text-dark">
                  <span>Estimated Total:</span>
                  <span class="text-primary">${formatCurrency(estimatedBillAmount, settings.currencySymbol)}</span>
                </div>
              </div>
            </div>

            <button class="btn btn-primary w-100 py-2 fw-semibold" id="btn-go-calculator">
              <i class="bi bi-arrow-right-circle me-1"></i>Launch Bill Calculator
            </button>
          </div>
        </div>
      </div>
    `;

    // Render Mini Chart
    setTimeout(() => {
      const canvas = document.getElementById('dashboard-mini-chart');
      if (canvas && window.Chart) {
        const existing = window.Chart.getChart(canvas);
        if (existing) {
          existing.destroy();
        }

        const recentReadings = analytics.dailyTrend.slice(-14);
        const labels = recentReadings.map(r => {
          const d = new Date(r.date);
          return `${d.getDate()} ${d.toLocaleString('en-US', { month: 'short' })}`;
        });
        const data = recentReadings.map(r => r.unitsConsumed);
        const colors = recentReadings.map(r => r.unitsConsumed >= threshold ? '#F59E0B' : '#2563EB');

        new window.Chart(canvas, {
          type: 'bar',
          data: {
            labels,
            datasets: [{
              label: 'Consumption (kWh)',
              data,
              backgroundColor: colors,
              borderRadius: 4
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false }
            },
            scales: {
              y: { beginAtZero: true, grid: { color: '#f1f5f9' } },
              x: { grid: { display: false } }
            }
          }
        });
      }
    }, 50);

    // Event listeners
    container.querySelector('#btn-quick-analytics')?.addEventListener('click', () => onNavigate('analytics'));
    container.querySelector('#btn-quick-calc')?.addEventListener('click', () => onNavigate('calculator'));
    container.querySelector('#btn-alert-view')?.addEventListener('click', () => onNavigate('analytics'));
    container.querySelector('#link-full-analytics')?.addEventListener('click', (e) => {
      e.preventDefault();
      onNavigate('analytics');
    });
    container.querySelector('#btn-go-calculator')?.addEventListener('click', () => onNavigate('calculator'));

  } else {
    // --- BILLING TEAM DASHBOARD ---
    const allCustomers = storage.getCustomers().filter(c => c.role !== 'billing_team');
    const allMeters = storage.getMeters();
    const allBills = storage.getBills();

    container.innerHTML = `
      <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h2 class="h4 mb-1 fw-bold text-dark">Utility Operations Central</h2>
          <p class="text-muted small mb-0"><i class="bi bi-shield-check me-1 text-success"></i>Billing Team Portal &bull; Enterprise Smart Meter Operations</p>
        </div>
        <div class="d-flex gap-2">
          <button class="btn btn-outline-primary btn-sm" id="btn-admin-customers">
            <i class="bi bi-people me-1"></i>Manage Customers
          </button>
          <button class="btn btn-primary btn-sm" id="btn-admin-tariffs">
            <i class="bi bi-sliders me-1"></i>Tariff Rules
          </button>
        </div>
      </div>

      <!-- Billing Team Stat Cards -->
      <div class="row g-3 mb-4">
        <div class="col-12 col-sm-6 col-xl-3">
          <div class="dashboard-card stat-card">
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <div class="stat-label">Active Customers</div>
                <div class="stat-value text-primary">${allCustomers.length}</div>
                <span class="badge bg-light text-muted border">Registered Consumers</span>
              </div>
              <div class="stat-icon primary"><i class="bi bi-people-fill"></i></div>
            </div>
          </div>
        </div>

        <div class="col-12 col-sm-6 col-xl-3">
          <div class="dashboard-card stat-card">
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <div class="stat-label">Smart Meters</div>
                <div class="stat-value text-dark">${allMeters.length}</div>
                <span class="badge bg-light text-success border">100% Online</span>
              </div>
              <div class="stat-icon success"><i class="bi bi-speedometer2"></i></div>
            </div>
          </div>
        </div>

        <div class="col-12 col-sm-6 col-xl-3">
          <div class="dashboard-card stat-card">
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <div class="stat-label">Bills Generated</div>
                <div class="stat-value text-success">${allBills.length}</div>
                <span class="badge bg-light text-muted border">Historical Invoices</span>
              </div>
              <div class="stat-icon warning"><i class="bi bi-receipt-cutoff"></i></div>
            </div>
          </div>
        </div>

        <div class="col-12 col-sm-6 col-xl-3">
          <div class="dashboard-card stat-card">
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <div class="stat-label">Active Tariff Rate</div>
                <div class="stat-value text-secondary">${formatCurrency(tariff.ratePerUnit, settings.currencySymbol)}</div>
                <span class="badge bg-light text-muted border">${tariff.tariffName}</span>
              </div>
              <div class="stat-icon danger"><i class="bi bi-tag-fill"></i></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Operations Table -->
      <div class="dashboard-card p-4">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <h3 class="h6 fw-bold mb-0">Customer Meter Registry</h3>
          <button class="btn btn-sm btn-outline-primary" id="btn-admin-view-all">View All in Management &rarr;</button>
        </div>
        <div class="table-responsive">
          <table class="table table-hover table-custom mb-0">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Meter ID</th>
                <th>Address</th>
                <th>Prev Reading</th>
                <th>Curr Reading</th>
                <th>Delta</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${allCustomers.map(c => {
                const m = allMeters.find(meter => meter.meterId === c.meterId) || {};
                const delta = (m.currentReading || 0) - (m.previousReading || 0);
                return `
                  <tr>
                    <td><strong>${c.name}</strong><br><small class="text-muted">${c.customerId}</small></td>
                    <td><span class="badge bg-light text-dark border">${c.meterId}</span></td>
                    <td class="small text-muted">${c.address}</td>
                    <td>${m.previousReading ?? '-'} kWh</td>
                    <td><strong class="text-primary">${m.currentReading ?? '-'} kWh</strong></td>
                    <td><span class="badge ${delta > 200 ? 'bg-warning text-dark' : 'bg-light text-dark border'}">${delta} kWh</span></td>
                    <td>
                      <button class="btn btn-sm btn-outline-secondary btn-update-meter-quick" data-meter-id="${c.meterId}">
                        <i class="bi bi-pencil-square me-1"></i>Update
                      </button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    // Event listeners
    container.querySelector('#btn-admin-customers')?.addEventListener('click', () => onNavigate('admin-customers'));
    container.querySelector('#btn-admin-tariffs')?.addEventListener('click', () => onNavigate('admin-tariffs'));
    container.querySelector('#btn-admin-view-all')?.addEventListener('click', () => onNavigate('admin-customers'));
    container.querySelectorAll('.btn-update-meter-quick').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const meterId = e.currentTarget.getAttribute('data-meter-id');
        onNavigate('admin-customers', { openMeterModal: meterId });
      });
    });
  }
}

