/**
 * MeterMonitor - Comprehensive Initial Seed Data for All Personas
 * Compliant with PRD Section 10 (State and Data) & Section 17.2
 */
export const INITIAL_SEED_DATA = {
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
      coordinates: [12.9698, 77.7500]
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
    { recordId: "CON012", meterId: "MTR001", date: "2026-09-12", unitsConsumed: 28 }, // Spike
    { recordId: "CON013", meterId: "MTR001", date: "2026-09-13", unitsConsumed: 32 }, // Spike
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
    { recordId: "CON031", meterId: "MTR001", date: "2026-10-01", unitsConsumed: 25 }, // Spike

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
    { recordId: "CON115", meterId: "MTR002", date: "2026-09-15", unitsConsumed: 26 }, // Spike
    { recordId: "CON116", meterId: "MTR002", date: "2026-09-16", unitsConsumed: 7 },
    { recordId: "CON117", meterId: "MTR002", date: "2026-09-17", unitsConsumed: 8 },
    { recordId: "CON118", meterId: "MTR002", date: "2026-09-18", unitsConsumed: 6 },
    { recordId: "CON119", meterId: "MTR002", date: "2026-09-19", unitsConsumed: 7 },
    { recordId: "CON120", meterId: "MTR002", date: "2026-09-20", unitsConsumed: 8 },
    { recordId: "CON121", meterId: "MTR002", date: "2026-09-21", unitsConsumed: 9 },
    { recordId: "CON122", meterId: "MTR002", date: "2026-09-22", unitsConsumed: 29 }, // Spike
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
    { recordId: "CON205", meterId: "MTR003", date: "2026-09-05", unitsConsumed: 31 }, // Spike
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
    { recordId: "CON222", meterId: "MTR003", date: "2026-09-22", unitsConsumed: 35 }, // Spike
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
    currencySymbol: "₹",
    highConsumptionThreshold: 20,
    currentRole: "homeowner",
    activeCustomerId: "CUS001"
  }
};
