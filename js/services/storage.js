/**
 * MeterMonitor - Storage DAO Service
 * Manages localStorage operations with fallback to seed data.
 * Compliant with PRD Section 10.6 & 22 (Implementation Clarifications)
 */
import { INITIAL_SEED_DATA } from '../data/seedData.js';

export const STORAGE_KEYS = {
  CUSTOMERS: 'metermonitor_customers',
  METERS: 'metermonitor_meters',
  READINGS: 'metermonitor_readings',
  BILLS: 'metermonitor_bills',
  TARIFFS: 'metermonitor_tariffs',
  SETTINGS: 'metermonitor_settings'
};

class StorageService {
  constructor() {
    this.init();
  }

  /**
   * Initializes localStorage with seed data if keys are absent.
   */
  init() {
    try {
      if (!localStorage.getItem(STORAGE_KEYS.CUSTOMERS)) {
        localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(INITIAL_SEED_DATA.customers));
      }
      if (!localStorage.getItem(STORAGE_KEYS.METERS)) {
        localStorage.setItem(STORAGE_KEYS.METERS, JSON.stringify(INITIAL_SEED_DATA.meters));
      }
      if (!localStorage.getItem(STORAGE_KEYS.READINGS)) {
        localStorage.setItem(STORAGE_KEYS.READINGS, JSON.stringify(INITIAL_SEED_DATA.readings));
      } else {
        // Upgrade check: Ensure all personas (MTR001, MTR002, MTR003) have consumption data
        const currentReadings = this.getReadings();
        if (!currentReadings.some(r => r.meterId === 'MTR002') || !currentReadings.some(r => r.meterId === 'MTR003')) {
          localStorage.setItem(STORAGE_KEYS.READINGS, JSON.stringify(INITIAL_SEED_DATA.readings));
          localStorage.setItem(STORAGE_KEYS.BILLS, JSON.stringify(INITIAL_SEED_DATA.bills));
        }
      }
      if (!localStorage.getItem(STORAGE_KEYS.BILLS)) {
        localStorage.setItem(STORAGE_KEYS.BILLS, JSON.stringify(INITIAL_SEED_DATA.bills));
      }
      if (!localStorage.getItem(STORAGE_KEYS.TARIFFS)) {
        localStorage.setItem(STORAGE_KEYS.TARIFFS, JSON.stringify(INITIAL_SEED_DATA.tariffs));
      }
      if (!localStorage.getItem(STORAGE_KEYS.SETTINGS)) {
        localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(INITIAL_SEED_DATA.settings));
      }
    } catch (e) {
      console.error('Failed to initialize localStorage:', e);
    }
  }

  /**
   * Resets all stores to original initial sample data.
   */
  resetToDefaults() {
    localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(INITIAL_SEED_DATA.customers));
    localStorage.setItem(STORAGE_KEYS.METERS, JSON.stringify(INITIAL_SEED_DATA.meters));
    localStorage.setItem(STORAGE_KEYS.READINGS, JSON.stringify(INITIAL_SEED_DATA.readings));
    localStorage.setItem(STORAGE_KEYS.BILLS, JSON.stringify(INITIAL_SEED_DATA.bills));
    localStorage.setItem(STORAGE_KEYS.TARIFFS, JSON.stringify(INITIAL_SEED_DATA.tariffs));
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(INITIAL_SEED_DATA.settings));
  }

  // --- Customers ---
  getCustomers() {
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOMERS);
    return raw ? JSON.parse(raw) : [];
  }

  getCustomerById(customerId) {
    const customers = this.getCustomers();
    return customers.find(c => c.customerId === customerId) || null;
  }

  saveCustomer(customer) {
    const customers = this.getCustomers();
    const index = customers.findIndex(c => c.customerId === customer.customerId);
    if (index >= 0) {
      customers[index] = customer;
    } else {
      customers.push(customer);
    }
    localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(customers));
  }

  // --- Meters ---
  getMeters() {
    const raw = localStorage.getItem(STORAGE_KEYS.METERS);
    return raw ? JSON.parse(raw) : [];
  }

  getMeterById(meterId) {
    const meters = this.getMeters();
    return meters.find(m => m.meterId === meterId) || null;
  }

  getMeterByCustomerId(customerId) {
    const meters = this.getMeters();
    return meters.find(m => m.customerId === customerId) || null;
  }

  updateMeter(meter) {
    const meters = this.getMeters();
    const index = meters.findIndex(m => m.meterId === meter.meterId);
    if (index >= 0) {
      meters[index] = meter;
    } else {
      meters.push(meter);
    }
    localStorage.setItem(STORAGE_KEYS.METERS, JSON.stringify(meters));
  }

  // --- Readings ---
  getReadings() {
    const raw = localStorage.getItem(STORAGE_KEYS.READINGS);
    return raw ? JSON.parse(raw) : [];
  }

  getReadingsByMeterId(meterId) {
    const readings = this.getReadings();
    return readings.filter(r => r.meterId === meterId);
  }

  addReading(reading) {
    const readings = this.getReadings();
    readings.push(reading);
    localStorage.setItem(STORAGE_KEYS.READINGS, JSON.stringify(readings));
  }

  // --- Tariffs ---
  getTariff() {
    const raw = localStorage.getItem(STORAGE_KEYS.TARIFFS);
    return raw ? JSON.parse(raw) : INITIAL_SEED_DATA.tariffs;
  }

  saveTariff(tariff) {
    localStorage.setItem(STORAGE_KEYS.TARIFFS, JSON.stringify(tariff));
  }

  // --- Bills ---
  getBills() {
    const raw = localStorage.getItem(STORAGE_KEYS.BILLS);
    return raw ? JSON.parse(raw) : [];
  }

  getBillsByCustomerId(customerId) {
    const bills = this.getBills();
    return bills.filter(b => b.customerId === customerId);
  }

  saveBill(bill) {
    const bills = this.getBills();
    const index = bills.findIndex(b => b.billId === bill.billId);
    if (index >= 0) {
      bills[index] = bill;
    } else {
      bills.unshift(bill); // newest on top
    }
    localStorage.setItem(STORAGE_KEYS.BILLS, JSON.stringify(bills));
  }

  // --- Settings ---
  getSettings() {
    const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    return raw ? JSON.parse(raw) : INITIAL_SEED_DATA.settings;
  }

  updateSettings(partial) {
    const current = this.getSettings();
    const updated = { ...current, ...partial };
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(updated));
    return updated;
  }
}

export const storage = new StorageService();

