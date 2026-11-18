# MeterMonitor ⚡
### Smart Meter Analytics & Automated Billing Dashboard

**Track / ID:** PST_PD_022  
**Batch / Level:** 2026 Level 3 (Stretch)  
**Authors:** Shivanshu Kumar (PST-26-0064), Ankita Maurya (PST-26-0020)  
**PRD Specification:** Version 1.1  

---

## 1. Overview & Core Promise

**MeterMonitor** is an interactive, responsive smart meter analytics and automated electricity billing web dashboard built for both **Homeowners** and **Utility Billing Teams**.

- **Core Product Promise:** Homeowners can view their electricity consumption and calculate an estimated electricity bill in **under 30 seconds**.
- **Core Value Proposition:** Makes electricity consumption transparent, simple to understand, and easily auditable through a centralized dashboard.

---

## 2. Personas & Role Capabilities Matrix

MeterMonitor enforces role-based capabilities directly within JavaScript application logic (not merely by hiding interface buttons):

| Capability / Feature | Homeowner (e.g. Rahul Sharma) | Billing Team (Operator Desk) |
| :--- | :---: | :---: |
| **View Own Meter Consumption** | ✅ Yes | ✅ Yes |
| **View Interactive Usage Charts** | ✅ Yes | ✅ Yes |
| **Calculate Estimated Bill** | ✅ Yes | ✅ Yes |
| **View Own Billing History** | ✅ Yes | ✅ Yes |
| **View All Customer Records** | ❌ Blocked | ✅ Yes |
| **Search & Filter All Customers** | ❌ Blocked | ✅ Yes |
| **View All Smart Meters** | ❌ Blocked | ✅ Yes |
| **Update Sample Meter Readings** | ❌ Blocked | ✅ Yes |
| **Configure Global Tariff Rules** | ❌ Blocked | ✅ Yes |
| **Export Records to CSV** | ❌ Blocked | ✅ Yes |

---

## 3. Billing Domain Mathematics & Benchmark

Meter calculations use a single reusable function (`calculateBill`) adhering to PRD Section 6.1-B & 17.2:

$$\text{Units Consumed (kWh)} = \text{Current Cumulative Reading} - \text{Previous Cumulative Reading}$$
$$\text{Energy Charge (₹)} = \text{Units Consumed} \times \text{Tariff Rate}$$
$$\text{Subtotal (₹)} = \text{Energy Charge} + \text{Fixed Service Charge}$$
$$\text{Electricity Tax / Duty (₹)} = \text{Subtotal} \times \left(\frac{\text{Tax Percentage}}{100}\right)$$
$$\text{Total Estimated Bill (₹)} = \text{Subtotal} + \text{Tax}$$

### Standard PRD Benchmark Verification (Section 17.2)
- **Previous Meter Reading:** `1200 kWh`
- **Current Meter Reading:** `1450 kWh`
- **Tariff Rate:** `₹6.00 / kWh`
- **Fixed Grid Surcharge:** `₹50.00`
- **Tax / Duty:** `5%`

$$\text{Units Consumed} = 1450 - 1200 = 250\text{ kWh}$$
$$\text{Energy Charge} = 250 \times 6 = ₹1,500.00$$
$$\text{Subtotal} = 1500 + 50 = ₹1,550.00$$
$$\text{Tax} = 1550 \times 0.05 = ₹77.50$$
$$\mathbf{Total\ Estimated\ Bill} = 1550 + 77.50 = \mathbf{₹1,627.50}$$

---

## 4. Key Features Implemented

1. **Smart Meter Analytics (Chart.js Integration):**
   - Daily electricity consumption trend bar chart.
   - Monthly consumption comparison.
   - Automatic visual highlight for high-consumption anomaly days ($\ge 20\text{ kWh}$).
2. **Automated Bill Calculator:**
   - Pre-fills readings with one-click **"Load PRD Test Case"** button ($1200 \rightarrow 1450$).
   - Real-time validation preventing negative entries or $Current < Previous$.
   - Itemized charge breakdown (Units, Energy, Fixed, Tax, Total).
   - Printable invoice layout.
3. **Billing History & Invoices:**
   - Search by Bill ID, billing cycle, or customer.
   - Status filters (`All`, `Generated`, `Paid`, `Pending`).
   - One-click modal invoice preview.
   - CSV billing data export.
4. **Utility Customer Management & Meter Updates (Admin):**
   - Searchable registry of all customer accounts and smart meter links.
   - Modal to update cumulative meter readings with instant audit logging.
5. **Tariff Rules Management (Admin):**
   - Configurable per-unit rates, fixed monthly connection fees, and tax percentages.
   - Live simulation panel showing effect on standard 250 kWh bills.
   - One-click reset to standard Residential tariff (₹6/unit).
6. **In-Browser Automated Acceptance Test Runner:**
   - Built-in test execution tab that runs and validates the complete PRD Section 24 test checklist with pass/fail badges.
7. **Robust Persistence & Reset:**
   - Complete `localStorage` key-value persistence.
   - Dedicated "Reset Data" action restoring clean sample seed data.

---

## 5. State & Data Model (`localStorage` Keys)

The application stores structured JSON under the following PRD keys:

| LocalStorage Key | Entity | Description |
| :--- | :--- | :--- |
| `metermonitor_customers` | `Customer[]` | Preloaded customer accounts (`CUS001`, `CUS002`, `CUS003`) |
| `metermonitor_meters` | `SmartMeter[]` | Smart meter records (`MTR001`, `MTR002`, `MTR003`) |
| `metermonitor_readings` | `ConsumptionRecord[]` | Daily historical consumption intervals and units |
| `metermonitor_bills` | `BillEntity[]` | Generated and paid bill records |
| `metermonitor_tariffs` | `TariffConfig` | Active tariff parameters (rate, fixed charge, tax %) |
| `metermonitor_settings` | `Settings` | Currency symbol, threshold, and active demo role |

---

## 6. Project Architecture

```
d:\MeterMonitor\
├── index.html                   # Semantic HTML5 Application Shell
├── sample-data.json             # PRD Sample Seed Data (JSON)
├── css/
│   └── styles.css               # PRD Custom Theme & Print Stylesheet
├── js/
│   ├── app.js                   # Application Controller & Navigation Router
│   ├── data/
│   │   └── seedData.js          # Default Pre-loaded Demonstration Datasets
│   ├── services/
│   │   ├── storage.js           # LocalStorage Data Access Object (DAO)
│   │   ├── billingEngine.js     # Pure Billing Math & Input Validation Engine
│   │   └── analyticsEngine.js   # Aggregations, Anomaly Flags & Chart.js Config
│   └── components/
│       ├── dashboardView.js     # Homeowner & Billing Team Metric Cards
│       ├── analyticsView.js     # Daily/Monthly Consumption Visualizations
│       ├── calculatorView.js    # Bill Calculator Form & Detailed Breakdown
│       ├── billingHistoryView.js# Invoices Table, Search, Filter & CSV Export
│       └── adminView.js         # Customer Management, Reading Updates & Tariffs
├── tests/
│   ├── acceptanceTests.js       # In-Browser Automated Test Suite
│   └── nodeTestRunner.mjs       # Headless CLI Test Runner
└── README.md                    # Project Documentation
```

---

## 7. How to Run & Test the Application

### Option A: Open Directly in Any Modern Web Browser
Because MeterMonitor uses standard ES6 modules and modern web standards with zero compilation dependencies:
1. Double-click or open [index.html](file:///d:/MeterMonitor/index.html) in Google Chrome, Microsoft Edge, Firefox, or Safari.

### Option B: Run via a Local HTTP Server (Recommended)
If your browser restricts ES modules on `file://`:
```powershell
# Using Python
python -m http.server 8000

# OR using Node.js npx
npx serve .
```
Then navigate to: `http://localhost:8000`

### Option C: Run the Automated CLI Test Suite
```powershell
node tests/nodeTestRunner.mjs
```
*(All 21 test assertions pass with 0 failures)*

---

## 8. Step-by-Step Demonstration Script (PRD Section 17.2)

1. **Homeowner Experience:**
   - Ensure the demo role is set to **"Homeowner: Rahul Sharma (MTR001)"**.
   - Open **Dashboard** — observe current reading (`1450 kWh`), units consumed (`250 kWh`), and estimated bill amount (`₹1,627.50`).
   - Open **Consumption Analytics** — observe the daily usage chart. Notice amber warning bars on September 12 (28 kWh) and September 13 (32 kWh) triggering the high-usage alert badge.
   - Open **Bill Calculator** — click **"Load PRD Test Case (1200 → 1450)"** and click **Calculate Estimated Bill**. Verify the itemized breakdown equals **₹1,627.50**. Click **Save to Billing History**.
   - Refresh the page ($F5$) — observe all data persists.
2. **Billing Team Experience:**
   - In the top navigation bar, change Demo Role to **"Billing Team: Utility Operator"**.
   - Notice the **Utility Operations** section unlocks in the sidebar.
   - Open **Customer Management** — search for `"Priya"`, click **Update Meter**, enter a new reading, and save.
   - Open **Tariff Configuration** — adjust the unit rate from `₹6.00` to `₹8.00` and observe the live calculation simulation update.
3. **Acceptance Test Verification:**
   - Open **Acceptance Tests** from the sidebar to inspect the live automated test suite.

