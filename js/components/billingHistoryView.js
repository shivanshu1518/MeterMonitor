/**
 * MeterMonitor - Billing History View Component
 * Searchable, filterable list of generated bills with itemized invoice viewer & CSV export.
 * Compliant with PRD Section 6.1-C, 6.2 & 24.
 */
import { storage } from '../services/storage.js';
import { formatCurrency } from '../services/billingEngine.js';

export function renderBillingHistory(container, { currentUser, activeCustomer, showToast }) {
  const isBillingTeam = currentUser.role === 'billing_team';
  const settings = storage.getSettings();

  // If homeowner, only their own bills. If billing team, all bills.
  const allBills = isBillingTeam ? storage.getBills() : storage.getBillsByCustomerId(activeCustomer.customerId);
  const customers = storage.getCustomers();

  container.innerHTML = `
    <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
      <div>
        <h2 class="h4 mb-1 fw-bold text-dark">Billing History & Invoices</h2>
        <p class="text-muted small mb-0">
          ${isBillingTeam ? 'Viewing all customer billing records across the utility network.' : `Historical invoices for ${activeCustomer.name} (${activeCustomer.customerId})`}
        </p>
      </div>
      <div class="d-flex gap-2">
        <button class="btn btn-outline-secondary btn-sm" id="btn-export-bills-csv">
          <i class="bi bi-file-earmark-spreadsheet me-1"></i>Export to CSV
        </button>
      </div>
    </div>

    <!-- Filters Bar -->
    <div class="dashboard-card p-3 mb-4">
      <div class="row g-2">
        <div class="col-12 col-md-5">
          <div class="input-group input-group-sm">
            <span class="input-group-text bg-white"><i class="bi bi-search"></i></span>
            <input type="text" class="form-control" id="bills-search-input" placeholder="Search by Bill ID, period, or customer...">
          </div>
        </div>
        <div class="col-6 col-md-3">
          <select class="form-select form-select-sm" id="bills-status-filter">
            <option value="ALL">All Statuses</option>
            <option value="Generated">Generated</option>
            <option value="Paid">Paid</option>
            <option value="Pending">Pending</option>
          </select>
        </div>
        <div class="col-6 col-md-4 text-end d-flex align-items-center justify-content-end">
          <span class="text-muted small" id="bills-count-label">Showing ${allBills.length} records</span>
        </div>
      </div>
    </div>

    <!-- Bills Table -->
    <div class="dashboard-card p-4">
      <div class="table-responsive">
        <table class="table table-hover table-custom mb-0">
          <thead>
            <tr>
              <th>Bill ID</th>
              <th>Period</th>
              ${isBillingTeam ? '<th>Customer</th>' : ''}
              <th>Meter ID</th>
              <th>Readings (Prev &rarr; Curr)</th>
              <th>Units</th>
              <th>Total Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody id="bills-table-body">
            <!-- Rendered dynamically -->
          </tbody>
        </table>
      </div>

      <div id="bills-empty-state" class="d-none text-center py-5 text-muted">
        <i class="bi bi-file-earmark-x fs-1 opacity-50 mb-2"></i>
        <p class="mb-0">No billing records found matching your filter criteria.</p>
      </div>
    </div>

    <!-- Bill Details Modal -->
    <div class="modal fade" id="billModal" tabindex="-1" aria-labelledby="billModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 shadow">
          <div class="modal-header border-bottom">
            <h5 class="modal-title fw-bold" id="billModalLabel">Electricity Bill Invoice</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body p-4" id="bill-modal-content">
            <!-- Modal Body Content -->
          </div>
          <div class="modal-footer border-top">
            <button type="button" class="btn btn-outline-secondary btn-sm" data-bs-dismiss="modal">Close</button>
            <button type="button" class="btn btn-primary btn-sm" id="btn-modal-print">
              <i class="bi bi-printer me-1"></i>Print Invoice
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  const tbody = container.querySelector('#bills-table-body');
  const emptyState = container.querySelector('#bills-empty-state');
  const searchInput = container.querySelector('#bills-search-input');
  const statusFilter = container.querySelector('#bills-status-filter');
  const countLabel = container.querySelector('#bills-count-label');

  let currentDisplayedBills = [...allBills];

  function renderTableRows(bills) {
    currentDisplayedBills = bills;
    countLabel.textContent = `Showing ${bills.length} record(s)`;

    if (bills.length === 0) {
      tbody.innerHTML = '';
      emptyState.classList.remove('d-none');
      return;
    }

    emptyState.classList.add('d-none');
    tbody.innerHTML = bills.map(b => {
      const cust = customers.find(c => c.customerId === b.customerId) || {};
      const statusBadge = b.status === 'Paid' 
        ? 'bg-success-subtle text-success border border-success-subtle' 
        : 'bg-primary-subtle text-primary border border-primary-subtle';

      return `
        <tr>
          <td><code>${b.billId}</code></td>
          <td><strong>${b.billingPeriod}</strong></td>
          ${isBillingTeam ? `<td>${cust.name || b.customerId}<br><small class="text-muted">${b.customerId}</small></td>` : ''}
          <td><span class="badge bg-light text-dark border">${b.meterId}</span></td>
          <td>${b.previousReading} &rarr; ${b.currentReading}</td>
          <td><strong>${b.unitsConsumed} kWh</strong></td>
          <td class="fw-bold text-dark">${formatCurrency(b.totalAmount, settings.currencySymbol)}</td>
          <td><span class="badge ${statusBadge}">${b.status}</span></td>
          <td>
            <button class="btn btn-sm btn-outline-primary btn-view-bill" data-bill-id="${b.billId}">
              <i class="bi bi-eye me-1"></i>View
            </button>
          </td>
        </tr>
      `;
    }).join('');

    // Bind view buttons
    tbody.querySelectorAll('.btn-view-bill').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const billId = e.currentTarget.getAttribute('data-bill-id');
        const bill = allBills.find(item => item.billId === billId);
        if (bill) {
          openBillModal(bill);
        }
      });
    });
  }

  function filterBills() {
    const q = searchInput.value.toLowerCase().trim();
    const st = statusFilter.value;

    const filtered = allBills.filter(b => {
      const cust = customers.find(c => c.customerId === b.customerId) || {};
      const matchesSearch = 
        b.billId.toLowerCase().includes(q) ||
        b.billingPeriod.toLowerCase().includes(q) ||
        b.meterId.toLowerCase().includes(q) ||
        (cust.name && cust.name.toLowerCase().includes(q));

      const matchesStatus = st === 'ALL' || b.status === st;

      return matchesSearch && matchesStatus;
    });

    renderTableRows(filtered);
  }

  searchInput.addEventListener('input', filterBills);
  statusFilter.addEventListener('change', filterBills);

  // Initial render
  renderTableRows(allBills);

  // Bill Modal Opener
  function openBillModal(bill) {
    const cust = customers.find(c => c.customerId === bill.customerId) || {};
    const modalContent = container.querySelector('#bill-modal-content');

    modalContent.innerHTML = `
      <div class="text-center pb-3 border-bottom mb-3">
        <h5 class="fw-bold mb-1 text-primary">MeterMonitor Official Bill</h5>
        <p class="text-muted small mb-0">Invoice Reference: <strong>${bill.billId}</strong> &bull; Generated: ${bill.generatedDate || '2026-10-01'}</p>
      </div>

      <div class="row g-2 mb-3 small">
        <div class="col-6">
          <span class="text-muted">Customer Name:</span><br>
          <strong>${cust.name || bill.customerId}</strong>
        </div>
        <div class="col-6 text-end">
          <span class="text-muted">Meter Identifier:</span><br>
          <strong>${bill.meterId}</strong>
        </div>
        <div class="col-6">
          <span class="text-muted">Billing Period:</span><br>
          <strong>${bill.billingPeriod}</strong>
        </div>
        <div class="col-6 text-end">
          <span class="text-muted">Bill Status:</span><br>
          <span class="badge ${bill.status === 'Paid' ? 'bg-success' : 'bg-primary'}">${bill.status}</span>
        </div>
      </div>

      <div class="p-3 bg-light rounded-3 border mb-3">
        <div class="bill-line-item">
          <span>Previous Meter Reading:</span>
          <strong>${bill.previousReading} kWh</strong>
        </div>
        <div class="bill-line-item">
          <span>Current Meter Reading:</span>
          <strong>${bill.currentReading} kWh</strong>
        </div>
        <div class="bill-line-item">
          <span>Net Units Consumed:</span>
          <strong>${bill.unitsConsumed} kWh</strong>
        </div>
        <hr class="my-2">
        <div class="bill-line-item">
          <span>Energy Charges:</span>
          <span>${formatCurrency(bill.energyCharge, settings.currencySymbol)}</span>
        </div>
        <div class="bill-line-item">
          <span>Fixed Grid Charges:</span>
          <span>${formatCurrency(bill.fixedCharge, settings.currencySymbol)}</span>
        </div>
        <div class="bill-line-item">
          <span>Taxes & Duties:</span>
          <span>${formatCurrency(bill.tax, settings.currencySymbol)}</span>
        </div>
        <div class="bill-line-item total">
          <span>Total Payable:</span>
          <span class="text-primary">${formatCurrency(bill.totalAmount, settings.currencySymbol)}</span>
        </div>
      </div>
    `;

    const modalEl = document.getElementById('billModal');
    if (window.bootstrap && window.bootstrap.Modal) {
      const modal = new window.bootstrap.Modal(modalEl);
      modal.show();
    }
  }

  // Print in modal
  container.querySelector('#btn-modal-print')?.addEventListener('click', () => {
    window.print();
  });

  // Export CSV
  container.querySelector('#btn-export-bills-csv')?.addEventListener('click', () => {
    if (currentDisplayedBills.length === 0) {
      showToast('No records available to export.', 'warning');
      return;
    }

    let csv = 'BillID,CustomerID,CustomerName,MeterID,BillingPeriod,PreviousReading,CurrentReading,UnitsConsumed,EnergyCharge,FixedCharge,Tax,TotalAmount,Status\n';
    currentDisplayedBills.forEach(b => {
      const cust = customers.find(c => c.customerId === b.customerId) || {};
      csv += `${b.billId},${b.customerId},"${cust.name || ''}",${b.meterId},"${b.billingPeriod}",${b.previousReading},${b.currentReading},${b.unitsConsumed},${b.energyCharge},${b.fixedCharge},${b.tax},${b.totalAmount},${b.status}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `meter_monitor_bills_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Billing history exported to CSV successfully.', 'success');
  });
}

