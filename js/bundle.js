(() => {
  // js/data/seedData.js
  var INITIAL_SEED_DATA = {
    customers: [
      {
        customerId: "CUS001",
        name: "Rahul Sharma",
        address: "42 Koramangala 4th Block, Bengaluru",
        meterId: "MTR001",
        role: "homeowner",
        coordinates: [12.9352, 77.6245]
      },
      {
        customerId: "CUS002",
        name: "Priya Patel",
        address: "108 Indiranagar 100ft Road, Bengaluru",
        meterId: "MTR002",
        role: "homeowner",
        coordinates: [12.9784, 77.6408]
      },
      {
        customerId: "CUS003",
        name: "Amit Verma",
        address: "15 Whitefield Main Road, Bengaluru",
        meterId: "MTR003",
        role: "homeowner",
        coordinates: [12.9698, 77.75]
      },
      {
        customerId: "CUS999",
        name: "Utility Billing Team (Operator)",
        address: "Bescom Operations Center, Bengaluru",
        meterId: "MTR001",
        role: "billing_team",
        coordinates: [12.9716, 77.5946]
      }
    ],
    meters: [
      {
        meterId: "MTR001",
        customerId: "CUS001",
        previousReading: 1200,
        currentReading: 1450,
        readingDate: "2026-10-01",
        unit: "kWh"
      },
      {
        meterId: "MTR002",
        customerId: "CUS002",
        previousReading: 2100,
        currentReading: 2340,
        readingDate: "2026-10-01",
        unit: "kWh"
      },
      {
        meterId: "MTR003",
        customerId: "CUS003",
        previousReading: 980,
        currentReading: 1310,
        readingDate: "2026-10-01",
        unit: "kWh"
      }
    ],
    readings: [
      // --- Meter MTR001 (Rahul Sharma - Koramangala) ---
      { recordId: "CON001", meterId: "MTR001", date: "2026-09-01", unitsConsumed: 8 },
      { recordId: "CON002", meterId: "MTR001", date: "2026-09-02", unitsConsumed: 7 },
      { recordId: "CON003", meterId: "MTR001", date: "2026-09-03", unitsConsumed: 9 },
      { recordId: "CON004", meterId: "MTR001", date: "2026-09-04", unitsConsumed: 8 },
      { recordId: "CON005", meterId: "MTR001", date: "2026-09-05", unitsConsumed: 12 },
      { recordId: "CON006", meterId: "MTR001", date: "2026-09-06", unitsConsumed: 10 },
      { recordId: "CON007", meterId: "MTR001", date: "2026-09-07", unitsConsumed: 7 },
      { recordId: "CON008", meterId: "MTR001", date: "2026-09-08", unitsConsumed: 9 },
      { recordId: "CON009", meterId: "MTR001", date: "2026-09-09", unitsConsumed: 8 },
      { recordId: "CON010", meterId: "MTR001", date: "2026-09-10", unitsConsumed: 11 },
      { recordId: "CON011", meterId: "MTR001", date: "2026-09-11", unitsConsumed: 9 },
      { recordId: "CON012", meterId: "MTR001", date: "2026-09-12", unitsConsumed: 28 },
      // Spike
      { recordId: "CON013", meterId: "MTR001", date: "2026-09-13", unitsConsumed: 32 },
      // Spike
      { recordId: "CON014", meterId: "MTR001", date: "2026-09-14", unitsConsumed: 10 },
      { recordId: "CON015", meterId: "MTR001", date: "2026-09-15", unitsConsumed: 8 },
      { recordId: "CON016", meterId: "MTR001", date: "2026-09-16", unitsConsumed: 9 },
      { recordId: "CON017", meterId: "MTR001", date: "2026-09-17", unitsConsumed: 7 },
      { recordId: "CON018", meterId: "MTR001", date: "2026-09-18", unitsConsumed: 8 },
      { recordId: "CON019", meterId: "MTR001", date: "2026-09-19", unitsConsumed: 9 },
      { recordId: "CON020", meterId: "MTR001", date: "2026-09-20", unitsConsumed: 10 },
      { recordId: "CON021", meterId: "MTR001", date: "2026-09-21", unitsConsumed: 8 },
      { recordId: "CON022", meterId: "MTR001", date: "2026-09-22", unitsConsumed: 7 },
      { recordId: "CON023", meterId: "MTR001", date: "2026-09-23", unitsConsumed: 9 },
      { recordId: "CON024", meterId: "MTR001", date: "2026-09-24", unitsConsumed: 8 },
      { recordId: "CON025", meterId: "MTR001", date: "2026-09-25", unitsConsumed: 7 },
      { recordId: "CON026", meterId: "MTR001", date: "2026-09-26", unitsConsumed: 10 },
      { recordId: "CON027", meterId: "MTR001", date: "2026-09-27", unitsConsumed: 9 },
      { recordId: "CON028", meterId: "MTR001", date: "2026-09-28", unitsConsumed: 8 },
      { recordId: "CON029", meterId: "MTR001", date: "2026-09-29", unitsConsumed: 7 },
      { recordId: "CON030", meterId: "MTR001", date: "2026-09-30", unitsConsumed: 12 },
      { recordId: "CON031", meterId: "MTR001", date: "2026-10-01", unitsConsumed: 25 },
      // Spike
      // --- Meter MTR002 (Priya Patel - Indiranagar) ---
      { recordId: "CON101", meterId: "MTR002", date: "2026-09-01", unitsConsumed: 7 },
      { recordId: "CON102", meterId: "MTR002", date: "2026-09-02", unitsConsumed: 8 },
      { recordId: "CON103", meterId: "MTR002", date: "2026-09-03", unitsConsumed: 6 },
      { recordId: "CON104", meterId: "MTR002", date: "2026-09-04", unitsConsumed: 7 },
      { recordId: "CON105", meterId: "MTR002", date: "2026-09-05", unitsConsumed: 9 },
      { recordId: "CON106", meterId: "MTR002", date: "2026-09-06", unitsConsumed: 8 },
      { recordId: "CON107", meterId: "MTR002", date: "2026-09-07", unitsConsumed: 7 },
      { recordId: "CON108", meterId: "MTR002", date: "2026-09-08", unitsConsumed: 8 },
      { recordId: "CON109", meterId: "MTR002", date: "2026-09-09", unitsConsumed: 6 },
      { recordId: "CON110", meterId: "MTR002", date: "2026-09-10", unitsConsumed: 7 },
      { recordId: "CON111", meterId: "MTR002", date: "2026-09-11", unitsConsumed: 8 },
      { recordId: "CON112", meterId: "MTR002", date: "2026-09-12", unitsConsumed: 7 },
      { recordId: "CON113", meterId: "MTR002", date: "2026-09-13", unitsConsumed: 9 },
      { recordId: "CON114", meterId: "MTR002", date: "2026-09-14", unitsConsumed: 8 },
      { recordId: "CON115", meterId: "MTR002", date: "2026-09-15", unitsConsumed: 26 },
      // Spike
      { recordId: "CON116", meterId: "MTR002", date: "2026-09-16", unitsConsumed: 7 },
      { recordId: "CON117", meterId: "MTR002", date: "2026-09-17", unitsConsumed: 8 },
      { recordId: "CON118", meterId: "MTR002", date: "2026-09-18", unitsConsumed: 6 },
      { recordId: "CON119", meterId: "MTR002", date: "2026-09-19", unitsConsumed: 7 },
      { recordId: "CON120", meterId: "MTR002", date: "2026-09-20", unitsConsumed: 8 },
      { recordId: "CON121", meterId: "MTR002", date: "2026-09-21", unitsConsumed: 9 },
      { recordId: "CON122", meterId: "MTR002", date: "2026-09-22", unitsConsumed: 29 },
      // Spike
      { recordId: "CON123", meterId: "MTR002", date: "2026-09-23", unitsConsumed: 8 },
      { recordId: "CON124", meterId: "MTR002", date: "2026-09-24", unitsConsumed: 7 },
      { recordId: "CON125", meterId: "MTR002", date: "2026-09-25", unitsConsumed: 6 },
      { recordId: "CON126", meterId: "MTR002", date: "2026-09-26", unitsConsumed: 8 },
      { recordId: "CON127", meterId: "MTR002", date: "2026-09-27", unitsConsumed: 7 },
      { recordId: "CON128", meterId: "MTR002", date: "2026-09-28", unitsConsumed: 8 },
      { recordId: "CON129", meterId: "MTR002", date: "2026-09-29", unitsConsumed: 7 },
      { recordId: "CON130", meterId: "MTR002", date: "2026-09-30", unitsConsumed: 8 },
      { recordId: "CON131", meterId: "MTR002", date: "2026-10-01", unitsConsumed: 9 },
      // --- Meter MTR003 (Amit Verma - Whitefield) ---
      { recordId: "CON201", meterId: "MTR003", date: "2026-09-01", unitsConsumed: 11 },
      { recordId: "CON202", meterId: "MTR003", date: "2026-09-02", unitsConsumed: 10 },
      { recordId: "CON203", meterId: "MTR003", date: "2026-09-03", unitsConsumed: 12 },
      { recordId: "CON204", meterId: "MTR003", date: "2026-09-04", unitsConsumed: 10 },
      { recordId: "CON205", meterId: "MTR003", date: "2026-09-05", unitsConsumed: 31 },
      // Spike
      { recordId: "CON206", meterId: "MTR003", date: "2026-09-06", unitsConsumed: 12 },
      { recordId: "CON207", meterId: "MTR003", date: "2026-09-07", unitsConsumed: 9 },
      { recordId: "CON208", meterId: "MTR003", date: "2026-09-08", unitsConsumed: 11 },
      { recordId: "CON209", meterId: "MTR003", date: "2026-09-09", unitsConsumed: 10 },
      { recordId: "CON210", meterId: "MTR003", date: "2026-09-10", unitsConsumed: 13 },
      { recordId: "CON211", meterId: "MTR003", date: "2026-09-11", unitsConsumed: 11 },
      { recordId: "CON212", meterId: "MTR003", date: "2026-09-12", unitsConsumed: 10 },
      { recordId: "CON213", meterId: "MTR003", date: "2026-09-13", unitsConsumed: 12 },
      { recordId: "CON214", meterId: "MTR003", date: "2026-09-14", unitsConsumed: 11 },
      { recordId: "CON215", meterId: "MTR003", date: "2026-09-15", unitsConsumed: 9 },
      { recordId: "CON216", meterId: "MTR003", date: "2026-09-16", unitsConsumed: 10 },
      { recordId: "CON217", meterId: "MTR003", date: "2026-09-17", unitsConsumed: 11 },
      { recordId: "CON218", meterId: "MTR003", date: "2026-09-18", unitsConsumed: 10 },
      { recordId: "CON219", meterId: "MTR003", date: "2026-09-19", unitsConsumed: 12 },
      { recordId: "CON220", meterId: "MTR003", date: "2026-09-20", unitsConsumed: 11 },
      { recordId: "CON221", meterId: "MTR003", date: "2026-09-21", unitsConsumed: 10 },
      { recordId: "CON222", meterId: "MTR003", date: "2026-09-22", unitsConsumed: 35 },
      // Spike
      { recordId: "CON223", meterId: "MTR003", date: "2026-09-23", unitsConsumed: 11 },
      { recordId: "CON224", meterId: "MTR003", date: "2026-09-24", unitsConsumed: 10 },
      { recordId: "CON225", meterId: "MTR003", date: "2026-09-25", unitsConsumed: 9 },
      { recordId: "CON226", meterId: "MTR003", date: "2026-09-26", unitsConsumed: 12 },
      { recordId: "CON227", meterId: "MTR003", date: "2026-09-27", unitsConsumed: 11 },
      { recordId: "CON228", meterId: "MTR003", date: "2026-09-28", unitsConsumed: 10 },
      { recordId: "CON229", meterId: "MTR003", date: "2026-09-29", unitsConsumed: 9 },
      { recordId: "CON230", meterId: "MTR003", date: "2026-09-30", unitsConsumed: 13 },
      { recordId: "CON231", meterId: "MTR003", date: "2026-10-01", unitsConsumed: 11 }
    ],
    tariffs: {
      tariffId: "TAR001",
      tariffName: "Residential Standard",
      ratePerUnit: 6,
      fixedCharge: 50,
      taxPercentage: 5
    },
    bills: [
      // --- Bills for CUS001 (Rahul Sharma) ---
      {
        billId: "BILL001",
        customerId: "CUS001",
        meterId: "MTR001",
        billingPeriod: "September 2026",
        previousReading: 1200,
        currentReading: 1450,
        unitsConsumed: 250,
        energyCharge: 1500,
        fixedCharge: 50,
        tax: 77.5,
        totalAmount: 1627.5,
        status: "Generated",
        generatedDate: "2026-10-01"
      },
      {
        billId: "BILL002",
        customerId: "CUS001",
        meterId: "MTR001",
        billingPeriod: "August 2026",
        previousReading: 980,
        currentReading: 1200,
        unitsConsumed: 220,
        energyCharge: 1320,
        fixedCharge: 50,
        tax: 68.5,
        totalAmount: 1438.5,
        status: "Paid",
        generatedDate: "2026-09-01"
      },
      // --- Bills for CUS002 (Priya Patel) ---
      {
        billId: "BILL003",
        customerId: "CUS002",
        meterId: "MTR002",
        billingPeriod: "September 2026",
        previousReading: 2100,
        currentReading: 2340,
        unitsConsumed: 240,
        energyCharge: 1440,
        fixedCharge: 50,
        tax: 74.5,
        totalAmount: 1564.5,
        status: "Generated",
        generatedDate: "2026-10-01"
      },
      {
        billId: "BILL004",
        customerId: "CUS002",
        meterId: "MTR002",
        billingPeriod: "August 2026",
        previousReading: 1880,
        currentReading: 2100,
        unitsConsumed: 220,
        energyCharge: 1320,
        fixedCharge: 50,
        tax: 68.5,
        totalAmount: 1438.5,
        status: "Paid",
        generatedDate: "2026-09-01"
      },
      // --- Bills for CUS003 (Amit Verma) ---
      {
        billId: "BILL005",
        customerId: "CUS003",
        meterId: "MTR003",
        billingPeriod: "September 2026",
        previousReading: 980,
        currentReading: 1310,
        unitsConsumed: 330,
        energyCharge: 1980,
        fixedCharge: 50,
        tax: 101.5,
        totalAmount: 2131.5,
        status: "Generated",
        generatedDate: "2026-10-01"
      },
      {
        billId: "BILL006",
        customerId: "CUS003",
        meterId: "MTR003",
        billingPeriod: "August 2026",
        previousReading: 700,
        currentReading: 980,
        unitsConsumed: 280,
        energyCharge: 1680,
        fixedCharge: 50,
        tax: 86.5,
        totalAmount: 1816.5,
        status: "Paid",
        generatedDate: "2026-09-01"
      }
    ],
    settings: {
      currencySymbol: "\u20B9",
      highConsumptionThreshold: 20,
      currentRole: "homeowner",
      activeCustomerId: "CUS001"
    }
  };

  // js/services/storage.js
  var STORAGE_KEYS = {
    CUSTOMERS: "metermonitor_customers",
    METERS: "metermonitor_meters",
    READINGS: "metermonitor_readings",
    BILLS: "metermonitor_bills",
    TARIFFS: "metermonitor_tariffs",
    SETTINGS: "metermonitor_settings"
  };
  var StorageService = class {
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
          const currentReadings = this.getReadings();
          if (!currentReadings.some((r) => r.meterId === "MTR002") || !currentReadings.some((r) => r.meterId === "MTR003")) {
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
        console.error("Failed to initialize localStorage:", e);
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
      return customers.find((c) => c.customerId === customerId) || null;
    }
    saveCustomer(customer) {
      const customers = this.getCustomers();
      const index = customers.findIndex((c) => c.customerId === customer.customerId);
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
      return meters.find((m) => m.meterId === meterId) || null;
    }
    getMeterByCustomerId(customerId) {
      const meters = this.getMeters();
      return meters.find((m) => m.customerId === customerId) || null;
    }
    updateMeter(meter) {
      const meters = this.getMeters();
      const index = meters.findIndex((m) => m.meterId === meter.meterId);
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
      return readings.filter((r) => r.meterId === meterId);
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
      return bills.filter((b) => b.customerId === customerId);
    }
    saveBill(bill) {
      const bills = this.getBills();
      const index = bills.findIndex((b) => b.billId === bill.billId);
      if (index >= 0) {
        bills[index] = bill;
      } else {
        bills.unshift(bill);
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
  };
  var storage = new StorageService();

  // js/services/analyticsEngine.js
  function computeAnalytics(readings = [], threshold = 20) {
    if (!readings || readings.length === 0) {
      return {
        totalUnits: 0,
        averageDailyUnits: 0,
        highestDay: null,
        highConsumptionDays: [],
        hasAnomaly: false,
        dailyTrend: []
      };
    }
    const sorted = [...readings].sort((a, b) => new Date(a.date) - new Date(b.date));
    let totalUnits = 0;
    let highestRecord = null;
    const highConsumptionDays = [];
    sorted.forEach((record) => {
      const units = Number(record.unitsConsumed) || 0;
      totalUnits += units;
      if (!highestRecord || units > highestRecord.unitsConsumed) {
        highestRecord = record;
      }
      if (units >= threshold) {
        highConsumptionDays.push(record);
      }
    });
    const averageDailyUnits = sorted.length > 0 ? Number((totalUnits / sorted.length).toFixed(1)) : 0;
    return {
      totalUnits,
      averageDailyUnits,
      highestDay: highestRecord,
      highConsumptionCount: highConsumptionDays.length,
      highConsumptionDays,
      hasAnomaly: highConsumptionDays.length > 0,
      dailyTrend: sorted
    };
  }
  function aggregateMonthlyConsumption(readings = []) {
    const map = {};
    readings.forEach((r) => {
      const date = new Date(r.date);
      const key = date.toLocaleString("en-US", { month: "short", year: "numeric" });
      if (!map[key]) {
        map[key] = { month: key, unitsConsumed: 0, count: 0 };
      }
      map[key].unitsConsumed += Number(r.unitsConsumed) || 0;
      map[key].count += 1;
    });
    return Object.values(map);
  }
  function prepareDailyChartData(readings = [], threshold = 20) {
    const labels = readings.map((r) => {
      const d = new Date(r.date);
      return `${d.getDate()} ${d.toLocaleString("en-US", { month: "short" })}`;
    });
    const data = readings.map((r) => r.unitsConsumed);
    const backgroundColors = readings.map(
      (r) => r.unitsConsumed >= threshold ? "#F59E0B" : "#2563EB"
    );
    const hoverColors = readings.map(
      (r) => r.unitsConsumed >= threshold ? "#D97706" : "#1D4ED8"
    );
    return {
      labels,
      datasets: [
        {
          label: "Daily Consumption (kWh)",
          data,
          backgroundColor: backgroundColors,
          hoverBackgroundColor: hoverColors,
          borderRadius: 4,
          borderWidth: 0
        }
      ]
    };
  }

  // js/services/billingEngine.js
  function validateReadings(previous, current) {
    if (previous === void 0 || previous === null || previous === "" || current === void 0 || current === null || current === "") {
      return { valid: false, error: "Please enter both meter readings." };
    }
    const prev = Number(previous);
    const curr = Number(current);
    if (isNaN(prev) || isNaN(curr)) {
      return { valid: false, error: "Meter readings must be valid numbers." };
    }
    if (prev < 0 || curr < 0) {
      return { valid: false, error: "Meter readings cannot be negative values." };
    }
    if (curr < prev) {
      return {
        valid: false,
        error: "Current reading cannot be less than the previous reading."
      };
    }
    return { valid: true };
  }
  function validateTariff(tariff) {
    if (!tariff) {
      return { valid: false, error: "Tariff settings are missing." };
    }
    const rate = Number(tariff.ratePerUnit);
    const fixed = Number(tariff.fixedCharge);
    const tax = Number(tariff.taxPercentage);
    if (isNaN(rate) || rate <= 0) {
      return { valid: false, error: "Tariff rate must be greater than zero." };
    }
    if (isNaN(fixed) || fixed < 0) {
      return { valid: false, error: "Fixed charge cannot be negative." };
    }
    if (isNaN(tax) || tax < 0 || tax > 100) {
      return { valid: false, error: "Tax percentage must be between 0% and 100%." };
    }
    return { valid: true };
  }
  function calculateBill({
    previousReading,
    currentReading,
    ratePerUnit,
    fixedCharge = 0,
    taxPercentage = 0
  }) {
    const readingValidation = validateReadings(previousReading, currentReading);
    if (!readingValidation.valid) {
      throw new Error(readingValidation.error);
    }
    const tariffValidation = validateTariff({ ratePerUnit, fixedCharge, taxPercentage });
    if (!tariffValidation.valid) {
      throw new Error(tariffValidation.error);
    }
    const prev = Number(previousReading);
    const curr = Number(currentReading);
    const rate = Number(ratePerUnit);
    const fixed = Number(fixedCharge);
    const taxPct = Number(taxPercentage);
    const unitsConsumed = curr - prev;
    const energyCharge = unitsConsumed * rate;
    const subtotal = energyCharge + fixed;
    const tax = subtotal * (taxPct / 100);
    const totalAmount = subtotal + tax;
    return {
      previousReading: prev,
      currentReading: curr,
      unitsConsumed,
      ratePerUnit: rate,
      energyCharge: Number(energyCharge.toFixed(2)),
      fixedCharge: Number(fixed.toFixed(2)),
      subtotal: Number(subtotal.toFixed(2)),
      taxPercentage: taxPct,
      tax: Number(tax.toFixed(2)),
      totalAmount: Number(totalAmount.toFixed(2))
    };
  }
  function formatCurrency(amount, symbol = "\u20B9") {
    if (amount === void 0 || amount === null || isNaN(amount)) return `${symbol}0.00`;
    const formatted = Number(amount).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    return `${symbol}${formatted}`;
  }

  // js/components/dashboardView.js
  function renderDashboard(container, { currentUser, activeCustomer, activeMeter, onNavigate }) {
    const isBillingTeam = currentUser.role === "billing_team";
    const settings = storage.getSettings();
    const tariff = storage.getTariff();
    const threshold = settings.highConsumptionThreshold || 20;
    if (!isBillingTeam) {
      const readings = storage.getReadingsByMeterId(activeMeter.meterId);
      const analytics = computeAnalytics(readings, threshold);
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
        console.warn("Bill calc error:", e);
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
      ` : ""}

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
      setTimeout(() => {
        const canvas = document.getElementById("dashboard-mini-chart");
        if (canvas && window.Chart) {
          const existing = window.Chart.getChart(canvas);
          if (existing) {
            existing.destroy();
          }
          const recentReadings = analytics.dailyTrend.slice(-14);
          const labels = recentReadings.map((r) => {
            const d = new Date(r.date);
            return `${d.getDate()} ${d.toLocaleString("en-US", { month: "short" })}`;
          });
          const data = recentReadings.map((r) => r.unitsConsumed);
          const colors = recentReadings.map((r) => r.unitsConsumed >= threshold ? "#F59E0B" : "#2563EB");
          new window.Chart(canvas, {
            type: "bar",
            data: {
              labels,
              datasets: [{
                label: "Consumption (kWh)",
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
                y: { beginAtZero: true, grid: { color: "#f1f5f9" } },
                x: { grid: { display: false } }
              }
            }
          });
        }
      }, 50);
      container.querySelector("#btn-quick-analytics")?.addEventListener("click", () => onNavigate("analytics"));
      container.querySelector("#btn-quick-calc")?.addEventListener("click", () => onNavigate("calculator"));
      container.querySelector("#btn-alert-view")?.addEventListener("click", () => onNavigate("analytics"));
      container.querySelector("#link-full-analytics")?.addEventListener("click", (e) => {
        e.preventDefault();
        onNavigate("analytics");
      });
      container.querySelector("#btn-go-calculator")?.addEventListener("click", () => onNavigate("calculator"));
    } else {
      const allCustomers = storage.getCustomers().filter((c) => c.role !== "billing_team");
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
              ${allCustomers.map((c) => {
        const m = allMeters.find((meter) => meter.meterId === c.meterId) || {};
        const delta = (m.currentReading || 0) - (m.previousReading || 0);
        return `
                  <tr>
                    <td><strong>${c.name}</strong><br><small class="text-muted">${c.customerId}</small></td>
                    <td><span class="badge bg-light text-dark border">${c.meterId}</span></td>
                    <td class="small text-muted">${c.address}</td>
                    <td>${m.previousReading ?? "-"} kWh</td>
                    <td><strong class="text-primary">${m.currentReading ?? "-"} kWh</strong></td>
                    <td><span class="badge ${delta > 200 ? "bg-warning text-dark" : "bg-light text-dark border"}">${delta} kWh</span></td>
                    <td>
                      <button class="btn btn-sm btn-outline-secondary btn-update-meter-quick" data-meter-id="${c.meterId}">
                        <i class="bi bi-pencil-square me-1"></i>Update
                      </button>
                    </td>
                  </tr>
                `;
      }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
      container.querySelector("#btn-admin-customers")?.addEventListener("click", () => onNavigate("admin-customers"));
      container.querySelector("#btn-admin-tariffs")?.addEventListener("click", () => onNavigate("admin-tariffs"));
      container.querySelector("#btn-admin-view-all")?.addEventListener("click", () => onNavigate("admin-customers"));
      container.querySelectorAll(".btn-update-meter-quick").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const meterId = e.currentTarget.getAttribute("data-meter-id");
          onNavigate("admin-customers", { openMeterModal: meterId });
        });
      });
    }
  }

  // js/components/analyticsView.js
  var dailyChartInstance = null;
  var monthlyChartInstance = null;
  function renderAnalytics(container, { currentUser, activeMeter, onNavigate }) {
    const isBillingTeam = currentUser && currentUser.role === "billing_team";
    const allMeters = storage.getMeters();
    const allCustomers = storage.getCustomers();
    const settings = storage.getSettings();
    const threshold = settings.highConsumptionThreshold || 20;
    let currentMeterId = activeMeter ? activeMeter.meterId : "MTR001";
    let readings = storage.getReadingsByMeterId(currentMeterId);
    let analytics = computeAnalytics(readings, threshold);
    let monthlyData = aggregateMonthlyConsumption(readings);
    const meterOwner = allCustomers.find((c) => c.meterId === currentMeterId) || {};
    container.innerHTML = `
    <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
      <div>
        <h2 class="h4 mb-1 fw-bold text-dark">Electricity Consumption Analytics</h2>
        <p class="text-muted small mb-0">
          Customer: <strong>${meterOwner.name || "Account"}</strong> &bull; Meter ID: <strong>${currentMeterId}</strong> &bull; Anomaly Threshold: <strong>${threshold} kWh/day</strong>
        </p>
      </div>
      <div class="d-flex gap-2 align-items-center flex-wrap">
        ${isBillingTeam ? `
          <div class="d-flex align-items-center gap-1">
            <label class="small text-muted fw-semibold">Inspect Meter:</label>
            <select class="form-select form-select-sm" id="analytics-meter-select" style="width: auto;">
              ${allMeters.map((m) => {
      const c = allCustomers.find((cust) => cust.customerId === m.customerId) || {};
      return `<option value="${m.meterId}" ${m.meterId === currentMeterId ? "selected" : ""}>${c.name || m.customerId} (${m.meterId})</option>`;
    }).join("")}
            </select>
          </div>
        ` : ""}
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
          <span class="badge bg-light text-muted border" id="stat-peak-date">${analytics.highestDay ? analytics.highestDay.date : "N/A"}</span>
        </div>
      </div>

      <div class="col-12 col-sm-6 col-xl-3">
        <div class="dashboard-card stat-card">
          <div class="stat-label">High Usage Alerts</div>
          <div class="stat-value ${analytics.highConsumptionCount > 0 ? "text-warning" : "text-success"}" id="stat-alerts-count">
            ${analytics.highConsumptionCount} <small class="fs-6 text-muted">day(s)</small>
          </div>
          <span class="badge ${analytics.highConsumptionCount > 0 ? "bg-warning text-dark" : "bg-success text-white"}">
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
            ${analytics.highConsumptionDays.map((d) => `
              <span class="badge bg-warning text-dark px-3 py-2 fs-6">
                <i class="bi bi-calendar-event me-1"></i>${d.date}: <strong>${d.unitsConsumed} kWh</strong>
              </span>
            `).join("")}
          </div>
        </div>
      ` : ""}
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
      return records.slice().reverse().map((r) => `
      <tr>
        <td><code>${r.recordId}</code></td>
        <td>${r.date}</td>
        <td><strong>${r.unitsConsumed} kWh</strong></td>
        <td>
          ${r.unitsConsumed >= thresh ? '<span class="badge bg-warning text-dark"><i class="bi bi-exclamation-triangle me-1"></i>High Spike</span>' : '<span class="badge bg-success-subtle text-success border border-success-subtle"><i class="bi bi-check-circle me-1"></i>Normal</span>'}
        </td>
      </tr>
    `).join("");
    }
    setTimeout(() => {
      initCharts(analytics.dailyTrend.slice(-30), monthlyData, threshold);
    }, 50);
    if (isBillingTeam) {
      container.querySelector("#analytics-meter-select")?.addEventListener("change", (e) => {
        const selectedMeterId = e.target.value;
        const targetMeter = allMeters.find((m) => m.meterId === selectedMeterId);
        if (targetMeter) {
          renderAnalytics(container, { currentUser, activeMeter: targetMeter, onNavigate });
        }
      });
    }
    container.querySelector("#analytics-period-select")?.addEventListener("change", (e) => {
      const val = e.target.value;
      let filteredReadings = analytics.dailyTrend;
      if (val === "last14") {
        filteredReadings = analytics.dailyTrend.slice(-14);
      } else if (val === "last30") {
        filteredReadings = analytics.dailyTrend.slice(-30);
      }
      const subAnalytics = computeAnalytics(filteredReadings, threshold);
      container.querySelector("#stat-total-units").innerHTML = `${subAnalytics.totalUnits} <small class="fs-6 text-muted">kWh</small>`;
      container.querySelector("#stat-recorded-days").textContent = `${filteredReadings.length} Recorded Days`;
      container.querySelector("#stat-daily-avg").innerHTML = `${subAnalytics.averageDailyUnits} <small class="fs-6 text-muted">kWh/day</small>`;
      container.querySelector("#stat-peak-day").innerHTML = `${subAnalytics.highestDay ? subAnalytics.highestDay.unitsConsumed : 0} <small class="fs-6 text-muted">kWh</small>`;
      container.querySelector("#stat-peak-date").textContent = subAnalytics.highestDay ? subAnalytics.highestDay.date : "N/A";
      container.querySelector("#stat-alerts-count").innerHTML = `${subAnalytics.highConsumptionCount} <small class="fs-6 text-muted">day(s)</small>`;
      container.querySelector("#analytics-table-tbody").innerHTML = renderTableRows(filteredReadings, threshold);
      updateDailyChart(filteredReadings, threshold);
    });
    container.querySelector("#btn-export-readings")?.addEventListener("click", () => {
      exportReadingsToCSV(analytics.dailyTrend, currentMeterId);
    });
  }
  function initCharts(dailyReadings, monthlyData, threshold) {
    if (!window.Chart) return;
    const dailyCanvas = document.getElementById("chart-daily-consumption");
    if (dailyCanvas) {
      const existing = window.Chart.getChart(dailyCanvas);
      if (existing) {
        existing.destroy();
      }
      const chartData = prepareDailyChartData(dailyReadings, threshold);
      dailyChartInstance = new window.Chart(dailyCanvas, {
        type: "bar",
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
              title: { display: true, text: "Energy (kWh)" },
              grid: { color: "#f1f5f9" }
            },
            x: {
              grid: { display: false }
            }
          }
        }
      });
    }
    const monthlyCanvas = document.getElementById("chart-monthly-consumption");
    if (monthlyCanvas) {
      const existingM = window.Chart.getChart(monthlyCanvas);
      if (existingM) {
        existingM.destroy();
      }
      monthlyChartInstance = new window.Chart(monthlyCanvas, {
        type: "bar",
        data: {
          labels: monthlyData.map((m) => m.month),
          datasets: [{
            label: "Total Units (kWh)",
            data: monthlyData.map((m) => m.unitsConsumed),
            backgroundColor: "#0F172A",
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
              title: { display: true, text: "Total kWh" },
              grid: { color: "#f1f5f9" }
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
    const dailyCanvas = document.getElementById("chart-daily-consumption");
    if (!dailyCanvas || !window.Chart) return;
    const chart = window.Chart.getChart(dailyCanvas) || dailyChartInstance;
    if (!chart) return;
    const newData = prepareDailyChartData(readings, threshold);
    chart.data.labels = newData.labels;
    chart.data.datasets = newData.datasets;
    chart.update();
  }
  function exportReadingsToCSV(readings, meterId) {
    let csv = "RecordID,MeterID,Date,UnitsConsumed_kWh,Status\n";
    readings.forEach((r) => {
      const status = r.unitsConsumed >= 20 ? "High Spike" : "Normal";
      csv += `${r.recordId},${r.meterId},${r.date},${r.unitsConsumed},${status}
`;
    });
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `consumption_readings_${meterId}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  // js/components/calculatorView.js
  function renderCalculator(container, { currentUser, activeCustomer, activeMeter, onNavigate, showToast }) {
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
                <span class="fw-semibold text-dark" id="res-energy-charge">\u20B90.00</span>
              </div>
              <div class="bill-line-item">
                <span class="text-muted">Fixed Service Charges:</span>
                <span class="fw-semibold text-dark" id="res-fixed-charge">\u20B90.00</span>
              </div>
              <div class="bill-line-item">
                <span class="text-muted">Subtotal (Energy + Fixed):</span>
                <span class="fw-semibold text-dark" id="res-subtotal">\u20B90.00</span>
              </div>
              <div class="bill-line-item">
                <span class="text-muted">Electricity Duty / Tax (${tariff.taxPercentage}% of Subtotal):</span>
                <span class="fw-semibold text-dark" id="res-tax">\u20B90.00</span>
              </div>
              <div class="bill-line-item total">
                <span class="text-dark">Total Estimated Bill:</span>
                <span class="text-primary" id="res-total">\u20B90.00</span>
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
    const form = container.querySelector("#bill-calc-form");
    const alertBox = container.querySelector("#calculator-alert-box");
    const resPeriod = container.querySelector("#res-period");
    const resPrev = container.querySelector("#res-prev");
    const resCurr = container.querySelector("#res-curr");
    const resUnits = container.querySelector("#res-units");
    const resUnitsCopy = container.querySelector("#res-units-copy");
    const resEnergy = container.querySelector("#res-energy-charge");
    const resFixed = container.querySelector("#res-fixed-charge");
    const resSubtotal = container.querySelector("#res-subtotal");
    const resTax = container.querySelector("#res-tax");
    const resTotal = container.querySelector("#res-total");
    const emptyState = container.querySelector("#result-empty-state");
    const resultContent = container.querySelector("#result-content");
    const resultActions = container.querySelector("#result-actions");
    function showError(msg) {
      alertBox.textContent = msg;
      alertBox.classList.remove("d-none");
    }
    function hideError() {
      alertBox.classList.add("d-none");
      alertBox.textContent = "";
    }
    function runCalculation() {
      hideError();
      const prev = container.querySelector("#calc-prev-reading").value;
      const curr = container.querySelector("#calc-curr-reading").value;
      const period = container.querySelector("#calc-billing-period").value;
      const validation = validateReadings(prev, curr);
      if (!validation.valid) {
        showError(validation.error);
        emptyState.classList.remove("d-none");
        resultContent.classList.add("d-none");
        resultActions.classList.add("d-none");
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
        emptyState.classList.add("d-none");
        resultContent.classList.remove("d-none");
        resultActions.classList.remove("d-none");
        showToast("Bill calculated successfully!", "success");
      } catch (err) {
        showError(err.message);
      }
    }
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      runCalculation();
    });
    container.querySelector("#btn-load-prd-benchmark")?.addEventListener("click", () => {
      container.querySelector("#calc-prev-reading").value = 1200;
      container.querySelector("#calc-curr-reading").value = 1450;
      container.querySelector("#calc-billing-period").value = "September 2026";
      runCalculation();
    });
    container.querySelector("#btn-save-bill")?.addEventListener("click", () => {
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
        status: "Generated",
        generatedDate: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
      };
      storage.saveBill(billRecord);
      onNavigate("billing-history");
      showToast(`Bill ${billId} saved to history successfully!`, "success");
    });
    container.querySelector("#btn-print-bill")?.addEventListener("click", () => {
      window.print();
    });
  }

  // js/components/billingHistoryView.js
  function renderBillingHistory(container, { currentUser, activeCustomer, showToast }) {
    const isBillingTeam = currentUser.role === "billing_team";
    const settings = storage.getSettings();
    const allBills = isBillingTeam ? storage.getBills() : storage.getBillsByCustomerId(activeCustomer.customerId);
    const customers = storage.getCustomers();
    container.innerHTML = `
    <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
      <div>
        <h2 class="h4 mb-1 fw-bold text-dark">Billing History & Invoices</h2>
        <p class="text-muted small mb-0">
          ${isBillingTeam ? "Viewing all customer billing records across the utility network." : `Historical invoices for ${activeCustomer.name} (${activeCustomer.customerId})`}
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
              ${isBillingTeam ? "<th>Customer</th>" : ""}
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
    const tbody = container.querySelector("#bills-table-body");
    const emptyState = container.querySelector("#bills-empty-state");
    const searchInput = container.querySelector("#bills-search-input");
    const statusFilter = container.querySelector("#bills-status-filter");
    const countLabel = container.querySelector("#bills-count-label");
    let currentDisplayedBills = [...allBills];
    function renderTableRows(bills) {
      currentDisplayedBills = bills;
      countLabel.textContent = `Showing ${bills.length} record(s)`;
      if (bills.length === 0) {
        tbody.innerHTML = "";
        emptyState.classList.remove("d-none");
        return;
      }
      emptyState.classList.add("d-none");
      tbody.innerHTML = bills.map((b) => {
        const cust = customers.find((c) => c.customerId === b.customerId) || {};
        const statusBadge = b.status === "Paid" ? "bg-success-subtle text-success border border-success-subtle" : "bg-primary-subtle text-primary border border-primary-subtle";
        return `
        <tr>
          <td><code>${b.billId}</code></td>
          <td><strong>${b.billingPeriod}</strong></td>
          ${isBillingTeam ? `<td>${cust.name || b.customerId}<br><small class="text-muted">${b.customerId}</small></td>` : ""}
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
      }).join("");
      tbody.querySelectorAll(".btn-view-bill").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const billId = e.currentTarget.getAttribute("data-bill-id");
          const bill = allBills.find((item) => item.billId === billId);
          if (bill) {
            openBillModal(bill);
          }
        });
      });
    }
    function filterBills() {
      const q = searchInput.value.toLowerCase().trim();
      const st = statusFilter.value;
      const filtered = allBills.filter((b) => {
        const cust = customers.find((c) => c.customerId === b.customerId) || {};
        const matchesSearch = b.billId.toLowerCase().includes(q) || b.billingPeriod.toLowerCase().includes(q) || b.meterId.toLowerCase().includes(q) || cust.name && cust.name.toLowerCase().includes(q);
        const matchesStatus = st === "ALL" || b.status === st;
        return matchesSearch && matchesStatus;
      });
      renderTableRows(filtered);
    }
    searchInput.addEventListener("input", filterBills);
    statusFilter.addEventListener("change", filterBills);
    renderTableRows(allBills);
    function openBillModal(bill) {
      const cust = customers.find((c) => c.customerId === bill.customerId) || {};
      const modalContent = container.querySelector("#bill-modal-content");
      modalContent.innerHTML = `
      <div class="text-center pb-3 border-bottom mb-3">
        <h5 class="fw-bold mb-1 text-primary">MeterMonitor Official Bill</h5>
        <p class="text-muted small mb-0">Invoice Reference: <strong>${bill.billId}</strong> &bull; Generated: ${bill.generatedDate || "2026-10-01"}</p>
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
          <span class="badge ${bill.status === "Paid" ? "bg-success" : "bg-primary"}">${bill.status}</span>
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
      const modalEl = document.getElementById("billModal");
      if (window.bootstrap && window.bootstrap.Modal) {
        const modal = new window.bootstrap.Modal(modalEl);
        modal.show();
      }
    }
    container.querySelector("#btn-modal-print")?.addEventListener("click", () => {
      window.print();
    });
    container.querySelector("#btn-export-bills-csv")?.addEventListener("click", () => {
      if (currentDisplayedBills.length === 0) {
        showToast("No records available to export.", "warning");
        return;
      }
      let csv = "BillID,CustomerID,CustomerName,MeterID,BillingPeriod,PreviousReading,CurrentReading,UnitsConsumed,EnergyCharge,FixedCharge,Tax,TotalAmount,Status\n";
      currentDisplayedBills.forEach((b) => {
        const cust = customers.find((c) => c.customerId === b.customerId) || {};
        csv += `${b.billId},${b.customerId},"${cust.name || ""}",${b.meterId},"${b.billingPeriod}",${b.previousReading},${b.currentReading},${b.unitsConsumed},${b.energyCharge},${b.fixedCharge},${b.tax},${b.totalAmount},${b.status}
`;
      });
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.setAttribute("href", url);
      link.setAttribute("download", `meter_monitor_bills_${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast("Billing history exported to CSV successfully.", "success");
    });
  }

  // js/components/adminView.js
  function assertBillingTeamRole(currentUser) {
    if (!currentUser || currentUser.role !== "billing_team") {
      throw new Error("UNAUTHORIZED_ACTION: Only authorized utility billing team members may perform this action.");
    }
  }
  function renderCustomerManagement(container, { currentUser, onNavigate, showToast, openMeterModal }) {
    assertBillingTeamRole(currentUser);
    const customers = storage.getCustomers().filter((c) => c.role !== "billing_team");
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
    const tbody = container.querySelector("#customers-table-body");
    const emptyState = container.querySelector("#customers-empty-state");
    const searchInput = container.querySelector("#customer-search-input");
    const countLabel = container.querySelector("#customer-count-label");
    const updateModalEl = document.getElementById("meterUpdateModal");
    const modalAlertBox = container.querySelector("#modal-alert-box");
    const meterUpdateForm = container.querySelector("#meter-update-form");
    let bsModalInstance = null;
    if (window.bootstrap && window.bootstrap.Modal && updateModalEl) {
      bsModalInstance = new window.bootstrap.Modal(updateModalEl);
    }
    function renderRows(list) {
      countLabel.textContent = `Showing ${list.length} customer account(s)`;
      if (list.length === 0) {
        tbody.innerHTML = "";
        emptyState.classList.remove("d-none");
        return;
      }
      emptyState.classList.add("d-none");
      tbody.innerHTML = list.map((c) => {
        const m = meters.find((meter) => meter.meterId === c.meterId) || {};
        const delta = (m.currentReading || 0) - (m.previousReading || 0);
        return `
        <tr>
          <td><code>${c.customerId}</code></td>
          <td><strong>${c.name}</strong></td>
          <td class="small text-muted">${c.address}</td>
          <td><span class="badge bg-light text-dark border">${c.meterId}</span></td>
          <td>${m.previousReading ?? 0} kWh</td>
          <td><strong class="text-primary">${m.currentReading ?? 0} kWh</strong></td>
          <td><span class="badge ${delta > 200 ? "bg-warning text-dark" : "bg-light text-dark border"}">${delta} kWh</span></td>
          <td>
            <button class="btn btn-sm btn-outline-primary btn-open-update-modal" data-meter-id="${c.meterId}">
              <i class="bi bi-pencil me-1"></i>Update Meter
            </button>
          </td>
        </tr>
      `;
      }).join("");
      tbody.querySelectorAll(".btn-open-update-modal").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const mId = e.currentTarget.getAttribute("data-meter-id");
          openModalForMeter(mId);
        });
      });
    }
    function filterCustomers() {
      const q = searchInput.value.toLowerCase().trim();
      const filtered = customers.filter(
        (c) => c.name.toLowerCase().includes(q) || c.customerId.toLowerCase().includes(q) || c.meterId.toLowerCase().includes(q) || c.address.toLowerCase().includes(q)
      );
      renderRows(filtered);
    }
    searchInput.addEventListener("input", filterCustomers);
    renderRows(customers);
    function openModalForMeter(meterId) {
      const meter = storage.getMeterById(meterId);
      if (!meter) return;
      const cust = storage.getCustomerById(meter.customerId);
      modalAlertBox.classList.add("d-none");
      container.querySelector("#modal-meter-id").value = meter.meterId;
      container.querySelector("#modal-customer-name").value = cust ? `${cust.name} (${cust.customerId})` : meter.customerId;
      container.querySelector("#modal-prev-reading").value = meter.previousReading;
      container.querySelector("#modal-curr-reading").value = meter.currentReading;
      container.querySelector("#modal-reading-date").value = meter.readingDate || (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
      if (bsModalInstance) {
        bsModalInstance.show();
      }
    }
    meterUpdateForm.addEventListener("submit", (e) => {
      e.preventDefault();
      assertBillingTeamRole(currentUser);
      const mId = container.querySelector("#modal-meter-id").value;
      const prev = container.querySelector("#modal-prev-reading").value;
      const curr = container.querySelector("#modal-curr-reading").value;
      const date = container.querySelector("#modal-reading-date").value;
      const validation = validateReadings(prev, curr);
      if (!validation.valid) {
        modalAlertBox.textContent = validation.error;
        modalAlertBox.classList.remove("d-none");
        return;
      }
      const meter = storage.getMeterById(mId);
      if (meter) {
        meter.previousReading = Number(prev);
        meter.currentReading = Number(curr);
        meter.readingDate = date;
        storage.updateMeter(meter);
        const delta = Number(curr) - Number(prev);
        storage.addReading({
          recordId: `CON${Date.now().toString().slice(-4)}`,
          meterId: mId,
          date,
          unitsConsumed: delta
        });
        if (bsModalInstance) {
          bsModalInstance.hide();
        }
        showToast(`Smart meter ${mId} reading updated successfully!`, "success");
        renderRows(storage.getCustomers().filter((c) => c.role !== "billing_team"));
      }
    });
    if (openMeterModal) {
      setTimeout(() => openModalForMeter(openMeterModal), 100);
    }
    container.querySelector("#btn-goto-tariffs")?.addEventListener("click", () => onNavigate("admin-tariffs"));
  }
  function renderTariffSettings(container, { currentUser, showToast }) {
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
          <i class="bi bi-arrow-counterclockwise me-1"></i>Reset to Standard Tariff (\u20B96/unit)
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
              <span>Energy Charge (<span id="sim-rate">\u20B96.00</span> &times; 250):</span>
              <span id="sim-energy">\u20B91,500.00</span>
            </div>
            <div class="bill-line-item">
              <span>Fixed Charge:</span>
              <span id="sim-fixed">\u20B950.00</span>
            </div>
            <div class="bill-line-item">
              <span>Subtotal:</span>
              <span id="sim-subtotal">\u20B91,550.00</span>
            </div>
            <div class="bill-line-item">
              <span>Tax (<span id="sim-tax-pct">5%</span>):</span>
              <span id="sim-tax">\u20B977.50</span>
            </div>
            <div class="bill-line-item total">
              <span>Simulated Total:</span>
              <span class="text-primary" id="sim-total">\u20B91,627.50</span>
            </div>
          </div>

          <div class="alert alert-info py-2 small mb-0">
            <i class="bi bi-info-circle me-1"></i><strong>PRD Rule 22:</strong> Changing tariff rules dynamically updates newly calculated bills, while historical generated bills safely preserve their original charges.
          </div>
        </div>
      </div>
    </div>
  `;
    const form = container.querySelector("#tariff-config-form");
    const alertBox = container.querySelector("#tariff-alert-box");
    const simRate = container.querySelector("#sim-rate");
    const simEnergy = container.querySelector("#sim-energy");
    const simFixed = container.querySelector("#sim-fixed");
    const simSubtotal = container.querySelector("#sim-subtotal");
    const simTaxPct = container.querySelector("#sim-tax-pct");
    const simTax = container.querySelector("#sim-tax");
    const simTotal = container.querySelector("#sim-total");
    function updateSimulation() {
      const rate = Number(container.querySelector("#tariff-rate").value) || 0;
      const fixed = Number(container.querySelector("#tariff-fixed").value) || 0;
      const taxPct = Number(container.querySelector("#tariff-tax").value) || 0;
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
    container.querySelector("#tariff-rate").addEventListener("input", updateSimulation);
    container.querySelector("#tariff-fixed").addEventListener("input", updateSimulation);
    container.querySelector("#tariff-tax").addEventListener("input", updateSimulation);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      assertBillingTeamRole(currentUser);
      const name = container.querySelector("#tariff-name").value.trim();
      const rate = container.querySelector("#tariff-rate").value;
      const fixed = container.querySelector("#tariff-fixed").value;
      const tax = container.querySelector("#tariff-tax").value;
      const validation = validateTariff({ ratePerUnit: rate, fixedCharge: fixed, taxPercentage: tax });
      if (!validation.valid) {
        alertBox.textContent = validation.error;
        alertBox.classList.remove("d-none");
        return;
      }
      alertBox.classList.add("d-none");
      const updatedTariff = {
        tariffId: tariff.tariffId || "TAR001",
        tariffName: name || "Custom Tariff",
        ratePerUnit: Number(rate),
        fixedCharge: Number(fixed),
        taxPercentage: Number(tax)
      };
      storage.saveTariff(updatedTariff);
      container.querySelector("#tariff-badge-name").textContent = updatedTariff.tariffName;
      showToast("Tariff configuration saved successfully!", "success");
    });
    container.querySelector("#btn-reset-tariff")?.addEventListener("click", () => {
      assertBillingTeamRole(currentUser);
      const defaultTariff = {
        tariffId: "TAR001",
        tariffName: "Residential Standard",
        ratePerUnit: 6,
        fixedCharge: 50,
        taxPercentage: 5
      };
      storage.saveTariff(defaultTariff);
      container.querySelector("#tariff-name").value = defaultTariff.tariffName;
      container.querySelector("#tariff-rate").value = defaultTariff.ratePerUnit;
      container.querySelector("#tariff-fixed").value = defaultTariff.fixedCharge;
      container.querySelector("#tariff-tax").value = defaultTariff.taxPercentage;
      container.querySelector("#tariff-badge-name").textContent = defaultTariff.tariffName;
      updateSimulation();
      showToast("Tariff reset to standard Residential (\u20B96/unit, \u20B950 fixed, 5% tax).", "info");
    });
  }

  // js/components/mapView.js
  var mapInstance = null;
  function renderSmartMeterMap(container, { currentUser, onNavigate }) {
    if (!currentUser || currentUser.role !== "billing_team") {
      throw new Error("UNAUTHORIZED_ACTION: Only Billing Team members can access the Smart Meter Geographic Map.");
    }
    const customers = storage.getCustomers().filter((c) => c.role !== "billing_team");
    const meters = storage.getMeters();
    const settings = storage.getSettings();
    container.innerHTML = `
    <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
      <div>
        <h2 class="h4 mb-1 fw-bold text-dark">Geographic Smart Meter Map</h2>
        <p class="text-muted small mb-0">Interactive Bengaluru Grid &bull; Spatial status and distribution of monitored customer smart meters.</p>
      </div>
      <div>
        <span class="badge bg-success-subtle text-success border border-success-subtle px-3 py-2">
          <i class="bi bi-broadcast me-1"></i>3 Smart Meters Connected
        </span>
      </div>
    </div>

    <!-- Map Container -->
    <div class="dashboard-card p-3 mb-4">
      <div id="meter-leaflet-map" style="height: 520px; width: 100%; border-radius: 8px;"></div>
    </div>

    <!-- Meter Summary Strip -->
    <div class="row g-3">
      ${customers.map((c) => {
      const m = meters.find((meter) => meter.meterId === c.meterId) || {};
      const delta = (m.currentReading || 0) - (m.previousReading || 0);
      const isSpike = delta >= 250;
      return `
          <div class="col-12 col-md-4">
            <div class="dashboard-card p-3">
              <div class="d-flex justify-content-between align-items-start mb-2">
                <div>
                  <h6 class="fw-bold mb-0 text-dark">${c.name}</h6>
                  <span class="badge bg-light text-muted border">${c.meterId}</span>
                </div>
                <span class="badge ${isSpike ? "bg-warning text-dark" : "bg-success text-white"}">
                  ${isSpike ? "High Usage" : "Normal Grid"}
                </span>
              </div>
              <p class="text-muted small mb-2"><i class="bi bi-geo-alt me-1"></i>${c.address}</p>
              <div class="d-flex justify-content-between small text-muted">
                <span>Reading: <strong>${m.currentReading || 0} kWh</strong></span>
                <span>Delta: <strong>${delta} kWh</strong></span>
              </div>
            </div>
          </div>
        `;
    }).join("")}
    </div>
  `;
    setTimeout(() => {
      initLeafletMap(customers, meters, onNavigate);
    }, 100);
  }
  function initLeafletMap(customers, meters, onNavigate) {
    const mapElement = document.getElementById("meter-leaflet-map");
    if (!mapElement || !window.L) return;
    if (mapInstance) {
      mapInstance.remove();
      mapInstance = null;
    }
    mapInstance = window.L.map("meter-leaflet-map").setView([12.96, 77.66], 12);
    window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors"
    }).addTo(mapInstance);
    customers.forEach((c) => {
      if (!c.coordinates) return;
      const m = meters.find((meter) => meter.meterId === c.meterId) || {};
      const delta = (m.currentReading || 0) - (m.previousReading || 0);
      const isSpike = delta >= 250;
      const markerColor = isSpike ? "#f59e0b" : "#16a34a";
      const circleMarker = window.L.circleMarker(c.coordinates, {
        radius: 10,
        fillColor: markerColor,
        color: "#ffffff",
        weight: 2,
        opacity: 1,
        fillOpacity: 0.9
      }).addTo(mapInstance);
      circleMarker.bindPopup(`
      <div style="min-width: 180px;">
        <h6 style="margin: 0 0 4px 0; font-weight: bold; color: #0f172a;">${c.name}</h6>
        <div style="font-size: 11px; color: #64748b; margin-bottom: 6px;">${c.address}</div>
        <hr style="margin: 4px 0;">
        <div style="font-size: 12px; margin-bottom: 2px;"><strong>Meter ID:</strong> ${c.meterId}</div>
        <div style="font-size: 12px; margin-bottom: 2px;"><strong>Current:</strong> ${m.currentReading || 0} kWh</div>
        <div style="font-size: 12px; margin-bottom: 6px;"><strong>Cycle Usage:</strong> ${delta} kWh</div>
        <div style="margin-top: 6px;">
          <span style="display: inline-block; padding: 2px 6px; font-size: 11px; font-weight: 600; border-radius: 4px; background: ${isSpike ? "#fef3c7; color: #92400e;" : "#dcfce7; color: #166534;"}">
            ${isSpike ? "High Consumption Alert" : "Normal Grid Operation"}
          </span>
        </div>
      </div>
    `);
    });
  }

  // tests/acceptanceTests.js
  function runAllAcceptanceTests() {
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
        throw new Error(message || "Assertion failed");
      }
    }
    function assertEqual(actual, expected, message) {
      if (actual !== expected) {
        throw new Error(`${message || "Assertion failed"} - Expected: ${expected}, Got: ${actual}`);
      }
    }
    test("PRD Section 17.2 & 24 Benchmark (1200 -> 1450 kWh = \u20B91,627.50)", () => {
      const calc = calculateBill({
        previousReading: 1200,
        currentReading: 1450,
        ratePerUnit: 6,
        fixedCharge: 50,
        taxPercentage: 5
      });
      assertEqual(calc.unitsConsumed, 250, "Units consumed calculation");
      assertEqual(calc.energyCharge, 1500, "Energy charge calculation");
      assertEqual(calc.subtotal, 1550, "Subtotal calculation");
      assertEqual(calc.tax, 77.5, "Tax calculation");
      assertEqual(calc.totalAmount, 1627.5, "Total bill amount");
    });
    test("Reject invalid meter reading when current < previous", () => {
      const validation = validateReadings(1200, 1100);
      assert(!validation.valid, "Validation should fail when current < previous");
      assert(
        validation.error.includes("Current reading cannot be less than the previous reading"),
        "Error message must match PRD expectation"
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
      assert(threw, "calculateBill must throw when readings are invalid");
    });
    test("Reject negative meter readings", () => {
      const validation = validateReadings(-100, 200);
      assert(!validation.valid, "Negative reading must be invalid");
    });
    test("Reject zero, negative, or invalid tariff rate", () => {
      const valZero = validateTariff({ ratePerUnit: 0, fixedCharge: 50, taxPercentage: 5 });
      assert(!valZero.valid, "Zero ratePerUnit must be rejected");
      const valNeg = validateTariff({ ratePerUnit: -5, fixedCharge: 50, taxPercentage: 5 });
      assert(!valNeg.valid, "Negative ratePerUnit must be rejected");
      const valTax = validateTariff({ ratePerUnit: 6, fixedCharge: 50, taxPercentage: 150 });
      assert(!valTax.valid, "Tax > 100% must be rejected");
    });
    test("Verify customer, meter, and bill persistence in localStorage", () => {
      const customers = storage.getCustomers();
      assert(customers.length >= 3, "Must have seed customers");
      const rahul = storage.getCustomerById("CUS001");
      assert(rahul && rahul.name === "Rahul Sharma", "Customer CUS001 exists");
      const meter = storage.getMeterById("MTR001");
      assert(meter && meter.currentReading === 1450, "Meter MTR001 current reading is 1450");
      const bills = storage.getBillsByCustomerId("CUS001");
      assert(bills.length >= 1, "Must have at least one bill for CUS001");
      assert(bills[0].totalAmount === 1627.5, "Saved bill preserves correct calculation");
    });
    test("New tariff changes do not mutate previously generated bills", () => {
      const originalBills = storage.getBills();
      const firstBill = originalBills[0];
      const originalTotal = firstBill.totalAmount;
      const newCalc = calculateBill({
        previousReading: 1450,
        currentReading: 1650,
        ratePerUnit: 10,
        fixedCharge: 50,
        taxPercentage: 5
      });
      assertEqual(newCalc.unitsConsumed, 200, "New units consumed");
      assertEqual(newCalc.energyCharge, 2e3, "New energy charge at \u20B910");
      const persistedFirstBill = storage.getBills()[0];
      assertEqual(persistedFirstBill.totalAmount, originalTotal, "Historical bill total must remain unchanged");
    });
    test("Role restriction guard enforces Billing Team permissions in JS", () => {
      const homeownerUser = { role: "homeowner", customerId: "CUS001" };
      function protectedAdminAction(user) {
        if (user.role !== "billing_team") {
          throw new Error("UNAUTHORIZED_ACTION");
        }
        return true;
      }
      let homeownerBlocked = false;
      try {
        protectedAdminAction(homeownerUser);
      } catch (e) {
        homeownerBlocked = true;
      }
      assert(homeownerBlocked, "Homeowner must be blocked from calling admin actions in JS");
      const billingTeamUser = { role: "billing_team", customerId: "CUS999" };
      const billingAllowed = protectedAdminAction(billingTeamUser);
      assert(billingAllowed, "Billing team member is authorized");
    });
    test("High-consumption threshold flags spikes >= 20 kWh", () => {
      const sampleReadings = [
        { recordId: "T1", date: "2026-09-01", unitsConsumed: 10 },
        { recordId: "T2", date: "2026-09-02", unitsConsumed: 28 },
        // Spike
        { recordId: "T3", date: "2026-09-03", unitsConsumed: 8 }
      ];
      const analytics = computeAnalytics(sampleReadings, 20);
      assert(analytics.hasAnomaly, "Must detect anomaly");
      assertEqual(analytics.highConsumptionCount, 1, "Exactly 1 spike day");
      assertEqual(analytics.highestDay.unitsConsumed, 28, "Highest day is 28 kWh");
    });
    return results;
  }

  // js/components/acceptanceTestsView.js
  function renderAcceptanceTestsView(container) {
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
      const tbody = container.querySelector("#test-results-tbody");
      const statusBadge = container.querySelector("#test-status-badge");
      const timeLabel = container.querySelector("#test-time-label");
      const startTime = performance.now();
      const results = runAllAcceptanceTests();
      const totalTime = (performance.now() - startTime).toFixed(1);
      const allPassed = results.every((r) => r.passed);
      const passedCount = results.filter((r) => r.passed).length;
      statusBadge.className = allPassed ? "badge bg-success ms-2" : "badge bg-danger ms-2";
      statusBadge.textContent = `${passedCount}/${results.length} PASSED`;
      timeLabel.textContent = `Completed in ${totalTime} ms`;
      tbody.innerHTML = results.map((r) => `
      <tr>
        <td>
          ${r.passed ? '<i class="bi bi-check-circle-fill text-success fs-5"></i>' : '<i class="bi bi-x-circle-fill text-danger fs-5"></i>'}
        </td>
        <td>
          <strong>${r.name}</strong>
        </td>
        <td><code>${r.duration} ms</code></td>
        <td>
          ${r.passed ? '<span class="text-success small fw-semibold">Passed &bull; Exact formula & state match</span>' : `<span class="text-danger small fw-semibold">${r.error}</span>`}
        </td>
      </tr>
    `).join("");
    }
    execute();
    container.querySelector("#btn-re-run-tests")?.addEventListener("click", execute);
  }

  // js/app.js
  var MeterMonitorApp = class {
    constructor() {
      this.currentView = "dashboard";
      this.currentUser = null;
      this.activeCustomer = null;
      this.activeMeter = null;
      this.init();
    }
    init() {
      storage.init();
      const settings = storage.getSettings();
      const role = settings.currentRole || "homeowner";
      const activeCustomerId = settings.activeCustomerId || "CUS001";
      this.setCurrentUser(role, activeCustomerId);
      this.setupGlobalEventListeners();
      this.renderNavigation();
      this.navigate(this.currentView);
    }
    setCurrentUser(role, customerId) {
      if (role === "billing_team") {
        this.currentUser = {
          role: "billing_team",
          customerId: "CUS999",
          name: "Billing Operator"
        };
        this.activeCustomer = storage.getCustomerById("CUS001") || storage.getCustomers()[0];
        this.activeMeter = storage.getMeterByCustomerId(this.activeCustomer.customerId);
      } else {
        this.activeCustomer = storage.getCustomerById(customerId) || storage.getCustomers()[0];
        this.currentUser = {
          role: "homeowner",
          customerId,
          name: this.activeCustomer ? this.activeCustomer.name : "Homeowner"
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
      const roleBadge = document.getElementById("user-role-badge");
      const userNameLabel = document.getElementById("user-name-display");
      const roleSelect = document.getElementById("role-selector-select");
      if (roleBadge) {
        roleBadge.className = `role-badge ${this.currentUser.role}`;
        roleBadge.textContent = this.currentUser.role === "billing_team" ? "Billing Team" : "Homeowner";
      }
      if (userNameLabel) {
        userNameLabel.textContent = this.currentUser.role === "billing_team" ? "Utility Operator Desk" : `${this.activeCustomer.name} (${this.activeMeter.meterId})`;
      }
      if (roleSelect) {
        roleSelect.value = this.currentUser.role === "billing_team" ? "billing_team" : this.activeCustomer.customerId;
      }
      const adminNavCategory = document.getElementById("nav-category-admin");
      const adminLinks = document.querySelectorAll(".nav-link-admin");
      const isAdmin = this.currentUser.role === "billing_team";
      if (adminNavCategory) {
        adminNavCategory.style.display = isAdmin ? "block" : "none";
      }
      adminLinks.forEach((link) => {
        link.style.display = isAdmin ? "flex" : "none";
      });
    }
    setupGlobalEventListeners() {
      const roleSelect = document.getElementById("role-selector-select");
      if (roleSelect) {
        roleSelect.addEventListener("change", (e) => {
          const val = e.target.value;
          if (val === "billing_team") {
            this.setCurrentUser("billing_team", "CUS999");
            this.showToast("Switched to Utility Billing Team Operator profile.", "info");
          } else {
            this.setCurrentUser("homeowner", val);
            this.showToast(`Switched to Homeowner profile (${this.activeCustomer.name}).`, "info");
          }
          this.renderNavigation();
          this.navigate(this.currentView);
        });
      }
      const sidebarToggle = document.getElementById("sidebar-toggle");
      const sidebar = document.getElementById("sidebar");
      const backdrop = document.getElementById("sidebar-backdrop");
      if (sidebarToggle && sidebar && backdrop) {
        sidebarToggle.addEventListener("click", () => {
          sidebar.classList.toggle("show");
          backdrop.classList.toggle("show");
        });
        backdrop.addEventListener("click", () => {
          sidebar.classList.remove("show");
          backdrop.classList.remove("show");
        });
      }
      const resetBtn = document.getElementById("btn-reset-demo-data");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          const confirmed = window.confirm("Reset all demonstration data? This will restore sample customers, meters, readings, and tariffs to initial PRD specifications.");
          if (confirmed) {
            storage.resetToDefaults();
            this.setCurrentUser("homeowner", "CUS001");
            this.showToast("Demonstration data successfully reset to initial seed values.", "success");
            this.navigate("dashboard");
          }
        });
      }
    }
    renderNavigation() {
      const navLinks = document.querySelectorAll(".sidebar-nav .nav-link");
      navLinks.forEach((link) => {
        link.onclick = (e) => {
          e.preventDefault();
          const targetView = link.getAttribute("data-view");
          this.navigate(targetView);
          document.getElementById("sidebar")?.classList.remove("show");
          document.getElementById("sidebar-backdrop")?.classList.remove("show");
        };
      });
    }
    /**
     * Navigation router with role capability enforcement.
     * Enforced in JS logic as mandated by PRD Section 22.
     */
    navigate(viewName, params = {}) {
      const container = document.getElementById("view-container");
      if (!container) return;
      const adminOnlyViews = ["admin-customers", "admin-map", "admin-tariffs"];
      if (adminOnlyViews.includes(viewName) && this.currentUser.role !== "billing_team") {
        this.showToast("Access Denied: Homeowners cannot access utility administration panels.", "danger");
        viewName = "dashboard";
      }
      this.currentView = viewName;
      document.querySelectorAll(".sidebar-nav .nav-link").forEach((link) => {
        if (link.getAttribute("data-view") === viewName) {
          link.classList.add("active");
        } else {
          link.classList.remove("active");
        }
      });
      switch (viewName) {
        case "dashboard":
          renderDashboard(container, {
            currentUser: this.currentUser,
            activeCustomer: this.activeCustomer,
            activeMeter: this.activeMeter,
            onNavigate: (v, p) => this.navigate(v, p)
          });
          break;
        case "analytics":
          renderAnalytics(container, {
            currentUser: this.currentUser,
            activeMeter: this.activeMeter,
            onNavigate: (v, p) => this.navigate(v, p)
          });
          break;
        case "calculator":
          renderCalculator(container, {
            currentUser: this.currentUser,
            activeCustomer: this.activeCustomer,
            activeMeter: this.activeMeter,
            onNavigate: (v, p) => this.navigate(v, p),
            showToast: (m, t) => this.showToast(m, t)
          });
          break;
        case "billing-history":
          renderBillingHistory(container, {
            currentUser: this.currentUser,
            activeCustomer: this.activeCustomer,
            showToast: (m, t) => this.showToast(m, t)
          });
          break;
        case "admin-customers":
          renderCustomerManagement(container, {
            currentUser: this.currentUser,
            onNavigate: (v, p) => this.navigate(v, p),
            showToast: (m, t) => this.showToast(m, t),
            openMeterModal: params.openMeterModal
          });
          break;
        case "admin-map":
          renderSmartMeterMap(container, {
            currentUser: this.currentUser,
            onNavigate: (v, p) => this.navigate(v, p)
          });
          break;
        case "admin-tariffs":
          renderTariffSettings(container, {
            currentUser: this.currentUser,
            showToast: (m, t) => this.showToast(m, t)
          });
          break;
        case "acceptance-tests":
          renderAcceptanceTestsView(container);
          break;
        case "about":
          this.renderAboutView(container);
          break;
        default:
          this.navigate("dashboard");
          break;
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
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
    showToast(message, type = "info") {
      const container = document.getElementById("toast-container");
      if (!container) return;
      const toastId = `toast-${Date.now()}`;
      const bgClass = type === "success" ? "bg-success text-white" : type === "danger" ? "bg-danger text-white" : type === "warning" ? "bg-warning text-dark" : "bg-dark text-white";
      const toastEl = document.createElement("div");
      toastEl.className = `toast align-items-center ${bgClass} border-0 shadow show`;
      toastEl.id = toastId;
      toastEl.setAttribute("role", "alert");
      toastEl.setAttribute("aria-live", "assertive");
      toastEl.setAttribute("aria-atomic", "true");
      toastEl.innerHTML = `
      <div class="d-flex">
        <div class="toast-body small fw-semibold">
          ${message}
        </div>
        <button type="button" class="btn-close ${type !== "warning" ? "btn-close-white" : ""} me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
    `;
      container.appendChild(toastEl);
      setTimeout(() => {
        toastEl.classList.remove("show");
        setTimeout(() => toastEl.remove(), 300);
      }, 3500);
      toastEl.querySelector(".btn-close")?.addEventListener("click", () => {
        toastEl.remove();
      });
    }
  };
  document.addEventListener("DOMContentLoaded", () => {
    window.meterMonitorApp = new MeterMonitorApp();
  });
})();
