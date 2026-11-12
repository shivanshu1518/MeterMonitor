/**
 * MeterMonitor - Consumption Analytics View
 * Interactive Chart.js visualizations, anomaly detection, daily/monthly summaries.
 * Compliant with PRD Section 6.1-A & Feature Add-on 1.
 */
import { storage } from '../services/storage.js';
import { computeAnalytics, aggregateMonthlyConsumption, prepareDailyChartData } from '../services/analyticsEngine.js';

let dailyChartInstance = null;
let monthlyChartInstance = null;

export function renderAnalytics(container, { currentUser, activeMeter, onNavigate }) {
  const isBillingTeam = currentUser && currentUser.role === 'billing_team';
  const allMeters = storage.getMeters();
  const allCustomers = storage.getCustomers();
  const settings = storage.getSettings();
  const threshold = settings.highConsumptionThreshold || 20;

  // Selected meter (for Billing Team, allows picking any meter)
  let currentMeterId = activeMeter ? activeMeter.meterId : 'MTR001';
  let readings = storage.getReadingsByMeterId(currentMeterId);

  let analytics = computeAnalytics(readings, threshold);
  let monthlyData = aggregateMonthlyConsumption(readings);

  const meterOwner = allCustomers.find(c => c.meterId === currentMeterId) || {};

  container.innerHTML = `
    <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
      <div>
        <h2 class="h4 mb-1 fw-bold text-dark">Electricity Consumption Analytics</h2>
        <p class="text-muted small mb-0">
          Customer: <strong>${meterOwner.name || 'Account'}</strong> &bull; Meter ID: <strong>${currentMeterId}</strong> &bull; Anomaly Threshold: <strong>${threshold} kWh/day</strong>
        </p>
      </div>
      <div class="d-flex gap-2 align-items-center flex-wrap">
        ${isBillingTeam ? `
          <div class="d-flex align-items-center gap-1">
            <label class="small text-muted fw-semibold">Inspect Meter:</label>
            <select class="form-select form-select-sm" id="analytics-meter-select" style="width: auto;">
              ${allMeters.map(m => {
                const c = allCustomers.find(cust => cust.customerId === m.customerId) || {};
                return `<option value="${m.meterId}" ${m.meterId === currentMeterId ? 'selected' : ''}>${c.name || m.customerId} (${m.meterId})</option>`;
              }).join('')}
            </select>
          </div>
        ` : ''}
        <select class="form-select form-select-sm" id="analytics-period-select" style="width: auto;">
          <option value="last30" selected>Last 30 Days</option>
          <option value="last14">Last 14 Days</option>
          <option value="all">All Available History</option>
        </select>
        <button class="btn btn-outline-secondary btn-sm" id="btn-export-readings">
          <i class="bi bi-download me-1"></i>Export CSV
        </button>
      </div>
    </div>

    <!-- Analytics Stat Cards -->
    <div class="row g-3 mb-4">
      <div class="col-12 col-sm-6 col-xl-3">
        <div class="dashboard-card stat-card">
          <div class="stat-label">Total Units Tracked</div>
          <div class="stat-value text-primary" id="stat-total-units">${analytics.totalUnits} <small class="fs-6 text-muted">kWh</small></div>
          <span class="badge bg-light text-muted border" id="stat-recorded-days">${readings.length} Recorded Days</span>
        </div>
      </div>

      <div class="col-12 col-sm-6 col-xl-3">
        <div class="dashboard-card stat-card">
          <div class="stat-label">Daily Average</div>
          <div class="stat-value text-dark" id="stat-daily-avg">${analytics.averageDailyUnits} <small class="fs-6 text-muted">kWh/day</small></div>
          <span class="badge bg-light text-success border">Baseline Consumption</span>
        </div>
      </div>

      <div class="col-12 col-sm-6 col-xl-3">
        <div class="dashboard-card stat-card">
          <div class="stat-label">Peak Single Day</div>
          <div class="stat-value text-danger" id="stat-peak-day">${analytics.highestDay ? analytics.highestDay.unitsConsumed : 0} <small class="fs-6 text-muted">kWh</small></div>
          <span class="badge bg-light text-muted border" id="stat-peak-date">${analytics.highestDay ? analytics.highestDay.date : 'N/A'}</span>
        </div>
      </div>

      <div class="col-12 col-sm-6 col-xl-3">
        <div class="dashboard-card stat-card">
          <div class="stat-label">High Usage Alerts</div>
          <div class="stat-value ${analytics.highConsumptionCount > 0 ? 'text-warning' : 'text-success'}" id="stat-alerts-count">
            ${analytics.highConsumptionCount} <small class="fs-6 text-muted">day(s)</small>
          </div>
          <span class="badge ${analytics.highConsumptionCount > 0 ? 'bg-warning text-dark' : 'bg-success text-white'}">
            Threshold: &ge; ${threshold} kWh
          </span>
        </div>
      </div>
    </div>

    <div id="analytics-anomaly-container">
      ${analytics.hasAnomaly ? `
        <div class="alert-anomaly mb-4">
          <div class="d-flex align-items-center gap-2 mb-2">
            <i class="bi bi-lightning-charge-fill text-warning fs-5"></i>
            <strong>Unusual Energy Spikes Detected:</strong>
          </div>
          <div class="d-flex flex-wrap gap-2">
            ${analytics.highConsumptionDays.map(d => `
              <span class="badge bg-warning text-dark px-3 py-2 fs-6">
                <i class="bi bi-calendar-event me-1"></i>${d.date}: <strong>${d.unitsConsumed} kWh</strong>
              </span>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </div>

    <!-- Charts Row -->
    <div class="row g-4 mb-4">
      <div class="col-12 col-lg-8">
        <div class="dashboard-card p-4">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <h3 class="h6 fw-bold mb-0">Daily Electricity Consumption Trend</h3>
            <span class="badge bg-light text-muted border">Units: kWh</span>
          </div>
          <div class="chart-container">
            <canvas id="chart-daily-consumption"></canvas>
          </div>
        </div>
      </div>

      <div class="col-12 col-lg-4">
        <div class="dashboard-card p-4">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <h3 class="h6 fw-bold mb-0">Monthly Aggregates</h3>
            <span class="badge bg-light text-muted border">Month-on-Month</span>
          </div>
          <div class="chart-container">
            <canvas id="chart-monthly-consumption"></canvas>
          </div>
        </div>
      </div>
    </div>

    <!-- Historical Table -->
    <div class="dashboard-card p-4">
      <div class="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
        <h3 class="h6 fw-bold mb-0">Daily Reading History Log</h3>
        <span class="text-muted small" id="history-log-caption">Showing all logged intervals for Meter ID: ${currentMeterId}</span>
      </div>
      <div class="table-responsive" style="max-height: 380px; overflow-y: auto;">
        <table class="table table-hover table-custom mb-0">
          <thead>
            <tr>
              <th>Record ID</th>
              <th>Date</th>
              <th>Units Consumed (kWh)</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody id="analytics-table-tbody">
            ${renderTableRows(analytics.dailyTrend, threshold)}
          </tbody>
        </table>
      </div>
    </div>
  `;

  function renderTableRows(records, thresh) {
    if (!records || records.length === 0) {
      return `<tr><td colspan="4" class="text-center text-muted py-4">No reading records available for this period.</td></tr>`;
    }
    return records.slice().reverse().map(r => `
      <tr>
        <td><code>${r.recordId}</code></td>
        <td>${r.date}</td>
        <td><strong>${r.unitsConsumed} kWh</strong></td>
        <td>
          ${r.unitsConsumed >= thresh 
            ? '<span class="badge bg-warning text-dark"><i class="bi bi-exclamation-triangle me-1"></i>High Spike</span>'
            : '<span class="badge bg-success-subtle text-success border border-success-subtle"><i class="bi bi-check-circle me-1"></i>Normal</span>'
          }
        </td>
      </tr>
    `).join('');
  }

  // Initialize Chart.js
  setTimeout(() => {
    initCharts(analytics.dailyTrend.slice(-30), monthlyData, threshold);
  }, 50);

  // Meter selector for Billing Team
  if (isBillingTeam) {
    container.querySelector('#analytics-meter-select')?.addEventListener('change', (e) => {
      const selectedMeterId = e.target.value;
      const targetMeter = allMeters.find(m => m.meterId === selectedMeterId);
      if (targetMeter) {
        renderAnalytics(container, { currentUser, activeMeter: targetMeter, onNavigate });
      }
    });
  }

  // Period filter change
  container.querySelector('#analytics-period-select')?.addEventListener('change', (e) => {
    const val = e.target.value;
    let filteredReadings = analytics.dailyTrend;
    if (val === 'last14') {
      filteredReadings = analytics.dailyTrend.slice(-14);
    } else if (val === 'last30') {
      filteredReadings = analytics.dailyTrend.slice(-30);
    }

    // Update stats for filtered period
    const subAnalytics = computeAnalytics(filteredReadings, threshold);
    container.querySelector('#stat-total-units').innerHTML = `${subAnalytics.totalUnits} <small class="fs-6 text-muted">kWh</small>`;
    container.querySelector('#stat-recorded-days').textContent = `${filteredReadings.length} Recorded Days`;
    container.querySelector('#stat-daily-avg').innerHTML = `${subAnalytics.averageDailyUnits} <small class="fs-6 text-muted">kWh/day</small>`;
    container.querySelector('#stat-peak-day').innerHTML = `${subAnalytics.highestDay ? subAnalytics.highestDay.unitsConsumed : 0} <small class="fs-6 text-muted">kWh</small>`;
    container.querySelector('#stat-peak-date').textContent = subAnalytics.highestDay ? subAnalytics.highestDay.date : 'N/A';
    container.querySelector('#stat-alerts-count').innerHTML = `${subAnalytics.highConsumptionCount} <small class="fs-6 text-muted">day(s)</small>`;

    // Update table
    container.querySelector('#analytics-table-tbody').innerHTML = renderTableRows(filteredReadings, threshold);

    // Update chart
    updateDailyChart(filteredReadings, threshold);
  });

  // Export CSV
  container.querySelector('#btn-export-readings')?.addEventListener('click', () => {
    exportReadingsToCSV(analytics.dailyTrend, currentMeterId);
  });
}

function initCharts(dailyReadings, monthlyData, threshold) {
  if (!window.Chart) return;

  // 1. Daily Chart
  const dailyCanvas = document.getElementById('chart-daily-consumption');
  if (dailyCanvas) {
    const existing = window.Chart.getChart(dailyCanvas);
    if (existing) {
      existing.destroy();
    }
    const chartData = prepareDailyChartData(dailyReadings, threshold);
    dailyChartInstance = new window.Chart(dailyCanvas, {
      type: 'bar',
      data: chartData,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (context) => {
                const val = context.raw;
                return val >= threshold ? ` ${val} kWh (High Usage Spike!)` : ` ${val} kWh`;
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            title: { display: true, text: 'Energy (kWh)' },
            grid: { color: '#f1f5f9' }
          },
          x: {
            grid: { display: false }
          }
        }
      }
    });
  }

  // 2. Monthly Chart
  const monthlyCanvas = document.getElementById('chart-monthly-consumption');
  if (monthlyCanvas) {
    const existingM = window.Chart.getChart(monthlyCanvas);
    if (existingM) {
      existingM.destroy();
    }
    monthlyChartInstance = new window.Chart(monthlyCanvas, {
      type: 'bar',
      data: {
        labels: monthlyData.map(m => m.month),
        datasets: [{
          label: 'Total Units (kWh)',
          data: monthlyData.map(m => m.unitsConsumed),
          backgroundColor: '#0F172A',
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: {
            beginAtZero: true,
            title: { display: true, text: 'Total kWh' },
            grid: { color: '#f1f5f9' }
          },
          x: {
            grid: { display: false }
          }
        }
      }
    });
  }
}

function updateDailyChart(readings, threshold) {
  const dailyCanvas = document.getElementById('chart-daily-consumption');
  if (!dailyCanvas || !window.Chart) return;

  const chart = window.Chart.getChart(dailyCanvas) || dailyChartInstance;
  if (!chart) return;

  const newData = prepareDailyChartData(readings, threshold);
  chart.data.labels = newData.labels;
  chart.data.datasets = newData.datasets;
  chart.update();
}

function exportReadingsToCSV(readings, meterId) {
  let csv = 'RecordID,MeterID,Date,UnitsConsumed_kWh,Status\n';
  readings.forEach(r => {
    const status = r.unitsConsumed >= 20 ? 'High Spike' : 'Normal';
    csv += `${r.recordId},${r.meterId},${r.date},${r.unitsConsumed},${status}\n`;
  });

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `consumption_readings_${meterId}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
