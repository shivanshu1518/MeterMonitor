/**
 * MeterMonitor - Main Application Orchestrator
 * Navigation router, demo profile switcher, role guards & UI coordination.
 * Compliant with PRD Section 4 (Role Matrix), 8 (Screen Inventory) & 22.
 */
import { storage } from './services/storage.js';
import { renderDashboard } from './components/dashboardView.js';
import { renderAnalytics } from './components/analyticsView.js';
import { renderCalculator } from './components/calculatorView.js';
import { renderBillingHistory } from './components/billingHistoryView.js';
import { renderCustomerManagement, renderTariffSettings } from './components/adminView.js';
import { renderSmartMeterMap } from './components/mapView.js';
import { renderAcceptanceTestsView } from './components/acceptanceTestsView.js';

class MeterMonitorApp {
  constructor() {
    this.currentView = 'dashboard';
    this.currentUser = null;
    this.activeCustomer = null;
    this.activeMeter = null;

    this.init();
  }

  init() {
    // Ensure storage is seeded
    storage.init();

    // Load active settings
    const settings = storage.getSettings();
    const role = settings.currentRole || 'homeowner';
    const activeCustomerId = settings.activeCustomerId || 'CUS001';

    this.setCurrentUser(role, activeCustomerId);
    this.setupGlobalEventListeners();
    this.renderNavigation();
    this.navigate(this.currentView);
  }

  setCurrentUser(role, customerId) {
    if (role === 'billing_team') {
      this.currentUser = {
        role: 'billing_team',
        customerId: 'CUS999',
        name: 'Billing Operator'
      };
      // Operator operates over customer records
      this.activeCustomer = storage.getCustomerById('CUS001') || storage.getCustomers()[0];
      this.activeMeter = storage.getMeterByCustomerId(this.activeCustomer.customerId);
    } else {
      this.activeCustomer = storage.getCustomerById(customerId) || storage.getCustomers()[0];
      this.currentUser = {
        role: 'homeowner',
        customerId: customerId,
        name: this.activeCustomer ? this.activeCustomer.name : 'Homeowner'
      };
      this.activeMeter = storage.getMeterByCustomerId(this.activeCustomer.customerId);
    }

    storage.updateSettings({
      currentRole: this.currentUser.role,
      activeCustomerId: this.activeCustomer.customerId
    });

    this.updateUserUI();
  }

  updateUserUI() {
    const roleBadge = document.getElementById('user-role-badge');
    const userNameLabel = document.getElementById('user-name-display');
    const roleSelect = document.getElementById('role-selector-select');

    if (roleBadge) {
      roleBadge.className = `role-badge ${this.currentUser.role}`;
      roleBadge.textContent = this.currentUser.role === 'billing_team' ? 'Billing Team' : 'Homeowner';
    }

    if (userNameLabel) {
      userNameLabel.textContent = this.currentUser.role === 'billing_team' 
        ? 'Utility Operator Desk' 
        : `${this.activeCustomer.name} (${this.activeMeter.meterId})`;
    }

    if (roleSelect) {
      roleSelect.value = this.currentUser.role === 'billing_team' ? 'billing_team' : this.activeCustomer.customerId;
    }

    // Toggle Admin Navigation Links
    const adminNavCategory = document.getElementById('nav-category-admin');
    const adminLinks = document.querySelectorAll('.nav-link-admin');
    const isAdmin = this.currentUser.role === 'billing_team';

    if (adminNavCategory) {
      adminNavCategory.style.display = isAdmin ? 'block' : 'none';
    }
    adminLinks.forEach(link => {
      link.style.display = isAdmin ? 'flex' : 'none';
    });
  }

  setupGlobalEventListeners() {
    // Role Switcher Dropdown
    const roleSelect = document.getElementById('role-selector-select');
    if (roleSelect) {
      roleSelect.addEventListener('change', (e) => {
        const val = e.target.value;
        if (val === 'billing_team') {
          this.setCurrentUser('billing_team', 'CUS999');
          this.showToast('Switched to Utility Billing Team Operator profile.', 'info');
        } else {
          this.setCurrentUser('homeowner', val);
          this.showToast(`Switched to Homeowner profile (${this.activeCustomer.name}).`, 'info');
        }
        this.renderNavigation();
        // Re-render current view with selected persona's data
        this.navigate(this.currentView);
      });
    }

    // Mobile Sidebar Toggle
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');

    if (sidebarToggle && sidebar && backdrop) {
      sidebarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('show');
        backdrop.classList.toggle('show');
      });

      backdrop.addEventListener('click', () => {
        sidebar.classList.remove('show');
        backdrop.classList.remove('show');
      });
    }

    // Reset Data Action (PRD Section 10.6 & 22)
    const resetBtn = document.getElementById('btn-reset-demo-data');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        const confirmed = window.confirm('Reset all demonstration data? This will restore sample customers, meters, readings, and tariffs to initial PRD specifications.');
        if (confirmed) {
          storage.resetToDefaults();
          this.setCurrentUser('homeowner', 'CUS001');
          this.showToast('Demonstration data successfully reset to initial seed values.', 'success');
          this.navigate('dashboard');
        }
      });
    }
  }

  renderNavigation() {
    const navLinks = document.querySelectorAll('.sidebar-nav .nav-link');
    navLinks.forEach(link => {
      link.onclick = (e) => {
        e.preventDefault();
        const targetView = link.getAttribute('data-view');
        this.navigate(targetView);

        // Close mobile drawer if open
        document.getElementById('sidebar')?.classList.remove('show');
        document.getElementById('sidebar-backdrop')?.classList.remove('show');
      };
    });
  }

  /**
   * Navigation router with role capability enforcement.
   * Enforced in JS logic as mandated by PRD Section 22.
   */
  navigate(viewName, params = {}) {
    const container = document.getElementById('view-container');
    if (!container) return;

    // Hard JavaScript Role Permission Checks
    const adminOnlyViews = ['admin-customers', 'admin-map', 'admin-tariffs'];
    if (adminOnlyViews.includes(viewName) && this.currentUser.role !== 'billing_team') {
      this.showToast('Access Denied: Homeowners cannot access utility administration panels.', 'danger');
      viewName = 'dashboard';
    }

    this.currentView = viewName;

    // Update active nav class
    document.querySelectorAll('.sidebar-nav .nav-link').forEach(link => {
      if (link.getAttribute('data-view') === viewName) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Render corresponding view
    switch (viewName) {
      case 'dashboard':
        renderDashboard(container, {
          currentUser: this.currentUser,
          activeCustomer: this.activeCustomer,
          activeMeter: this.activeMeter,
          onNavigate: (v, p) => this.navigate(v, p)
        });
        break;

      case 'analytics':
        renderAnalytics(container, {
          currentUser: this.currentUser,
          activeMeter: this.activeMeter,
          onNavigate: (v, p) => this.navigate(v, p)
        });
        break;

      case 'calculator':
        renderCalculator(container, {
          currentUser: this.currentUser,
          activeCustomer: this.activeCustomer,
          activeMeter: this.activeMeter,
          onNavigate: (v, p) => this.navigate(v, p),
          showToast: (m, t) => this.showToast(m, t)
        });
        break;

      case 'billing-history':
        renderBillingHistory(container, {
          currentUser: this.currentUser,
          activeCustomer: this.activeCustomer,
          showToast: (m, t) => this.showToast(m, t)
        });
        break;

      case 'admin-customers':
        renderCustomerManagement(container, {
          currentUser: this.currentUser,
          onNavigate: (v, p) => this.navigate(v, p),
          showToast: (m, t) => this.showToast(m, t),
          openMeterModal: params.openMeterModal
        });
        break;

      case 'admin-map':
        renderSmartMeterMap(container, {
          currentUser: this.currentUser,
          onNavigate: (v, p) => this.navigate(v, p)
        });
        break;

      case 'admin-tariffs':
        renderTariffSettings(container, {
          currentUser: this.currentUser,
          showToast: (m, t) => this.showToast(m, t)
        });
        break;

      case 'acceptance-tests':
        renderAcceptanceTestsView(container);
        break;

      case 'about':
        this.renderAboutView(container);
        break;

      default:
        this.navigate('dashboard');
        break;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  renderAboutView(container) {
    const tariff = storage.getTariff();
    const settings = storage.getSettings();

    container.innerHTML = `
      <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h2 class="h4 mb-1 fw-bold text-dark">About MeterMonitor</h2>
          <p class="text-muted small mb-0">Project Brief, Architecture & Domain Mathematics Documentation</p>
        </div>
      </div>

      <div class="row g-4">
        <div class="col-12 col-lg-8">
          <div class="dashboard-card p-4 mb-4">
            <h3 class="h6 fw-bold text-primary mb-3">Project Overview</h3>
            <p><strong>MeterMonitor</strong> is an educational smart meter analytics and automated billing dashboard designed for homeowners and utility billing teams. It calculates transparent electricity bills based on cumulative meter readings and configurable tariff rules.</p>

            <h4 class="h6 fw-bold mt-4 mb-2">PRD Metadata</h4>
            <ul class="list-unstyled small text-muted">
              <li><strong>Track ID:</strong> PST_PD_022</li>
              <li><strong>Batch / Level:</strong> 2026 Level 3 (Stretch)</li>
              <li><strong>Student Authors:</strong> Shivanshu Kumar (PST-26-0064), Ankita Maurya (PST-26-0020)</li>
              <li><strong>Specification:</strong> PRD Version 1.1</li>
            </ul>

            <h4 class="h6 fw-bold mt-4 mb-2">Billing Calculation Mathematics</h4>
            <div class="bg-light p-3 rounded-3 border small">
              <div class="mb-1"><code>Units Consumed = Current Reading - Previous Reading</code></div>
              <div class="mb-1"><code>Energy Charge  = Units Consumed &times; Tariff Rate</code></div>
              <div class="mb-1"><code>Subtotal       = Energy Charge + Fixed Charge</code></div>
              <div class="mb-1"><code>Electricity Tax = Subtotal &times; Tax Percentage</code></div>
              <div><code>Total Bill     = Subtotal + Electricity Tax</code></div>
            </div>
          </div>
        </div>

        <div class="col-12 col-lg-4">
          <div class="dashboard-card p-4">
            <h3 class="h6 fw-bold mb-3">Active Configuration</h3>
            <div class="list-group list-group-flush small">
              <div class="list-group-item d-flex justify-content-between px-0">
                <span class="text-muted">Active Plan:</span>
                <strong>${tariff.tariffName}</strong>
              </div>
              <div class="list-group-item d-flex justify-content-between px-0">
                <span class="text-muted">Unit Rate:</span>
                <strong>${settings.currencySymbol}${tariff.ratePerUnit} / kWh</strong>
              </div>
              <div class="list-group-item d-flex justify-content-between px-0">
                <span class="text-muted">Fixed Service Charge:</span>
                <strong>${settings.currencySymbol}${tariff.fixedCharge}</strong>
              </div>
              <div class="list-group-item d-flex justify-content-between px-0">
                <span class="text-muted">Tax / Duty:</span>
                <strong>${tariff.taxPercentage}%</strong>
              </div>
              <div class="list-group-item d-flex justify-content-between px-0">
                <span class="text-muted">High Usage Spike Alert:</span>
                <strong>&ge; ${settings.highConsumptionThreshold} kWh/day</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toastId = `toast-${Date.now()}`;
    const bgClass = type === 'success' ? 'bg-success text-white' 
      : type === 'danger' ? 'bg-danger text-white' 
      : type === 'warning' ? 'bg-warning text-dark' 
      : 'bg-dark text-white';

    const toastEl = document.createElement('div');
    toastEl.className = `toast align-items-center ${bgClass} border-0 shadow show`;
    toastEl.id = toastId;
    toastEl.setAttribute('role', 'alert');
    toastEl.setAttribute('aria-live', 'assertive');
    toastEl.setAttribute('aria-atomic', 'true');

    toastEl.innerHTML = `
      <div class="d-flex">
        <div class="toast-body small fw-semibold">
          ${message}
        </div>
        <button type="button" class="btn-close ${type !== 'warning' ? 'btn-close-white' : ''} me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
    `;

    container.appendChild(toastEl);

    setTimeout(() => {
      toastEl.classList.remove('show');
      setTimeout(() => toastEl.remove(), 300);
    }, 3500);

    toastEl.querySelector('.btn-close')?.addEventListener('click', () => {
      toastEl.remove();
    });
  }
}

// Instantiate on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  window.meterMonitorApp = new MeterMonitorApp();
});

