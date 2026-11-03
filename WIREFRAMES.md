# MeterMonitor - Screen Wireframes Specification 📐
**PRD Deliverable:** Wireframes for all planned screens (Section 8 & Section 19)  
**Theme:** Smart Meter Analytics & Automated Billing Dashboard (Track PST_PD_022)

---

## 1. Global Application Layout Architecture

### Desktop Layout (>= 992px)
```
+----------------------------------------------------------------------------------------------------+
| SIDEBAR (260px)       | TOP NAVBAR (Sticky)                                                        |
| [⚡ MeterMonitor]      | [☰] Automated Billing System    Demo Role: [Homeowner: Rahul Sharma ▼]   |
| Profile: Rahul (MTR1) |                                 [↺ Reset Demo Data]                        |
|-----------------------+----------------------------------------------------------------------------|
| HOMEOWNER             | MAIN CONTENT VIEWPORT (#view-container)                                    |
| [Speedometer] Dashboard|                                                                            |
| [Graph] Analytics     |   (Dynamic View Rendering: Dashboard / Analytics / Calculator / History)    |
| [Calc] Bill Calculator|                                                                            |
| [Receipt] History     |                                                                            |
|                       |                                                                            |
| UTILITY OPS (Admin)   |                                                                            |
| [People] Customers    |                                                                            |
| [Sliders] Tariffs     |                                                                            |
|                       |                                                                            |
| VERIFICATION          |                                                                            |
| [Check] Tests         |                                                                            |
| [Info] About & Docs   |                                                                            |
+-----------------------+----------------------------------------------------------------------------+
```

### Phone Layout (< 768px)
```
+-------------------------------------------------------+
| [☰] MeterMonitor      Role: [Rahul ▼]  [↺ Reset]     |
+-------------------------------------------------------+
| (#sidebar drawers out as off-canvas modal when tapped)|
+-------------------------------------------------------+
| MAIN CONTENT VIEWPORT (Single-Column Stacking)        |
|                                                       |
| [ Stat Card 1: Current Reading ]                      |
| [ Stat Card 2: Units Consumed  ]                      |
| [ Stat Card 3: Estimated Bill  ]                      |
| [ Stat Card 4: Daily Average   ]                      |
|                                                       |
| [ Responsive Chart Container   ]                      |
|                                                       |
| [ Data Table with Horiz-Scroll ]                      |
+-------------------------------------------------------+
```

---

## 2. Screen 1: Dashboard View (Homeowner)

```
+----------------------------------------------------------------------------------------------------+
| Welcome back, Rahul Sharma                                              [Analytics] [Calculate]    |
| 42 Koramangala 4th Block • Meter ID: MTR001                                                        |
+----------------------------------------------------------------------------------------------------+
| ⚠ High Energy Usage Alert: We detected 2 days exceeding your 20 kWh threshold.    [Inspect Spikes] |
+----------------------------------------------------------------------------------------------------+
| [ Current Reading ]   | [ Units Consumed ]   | [ Estimated Bill ]   | [ Daily Average ]            |
|   1450 kWh            |   250 kWh            |   ₹1,627.50          |   9.2 kWh/day                |
|   As of 2026-10-01    |   Prev: 1200 kWh     |   Rate: ₹6.00/unit   |   31 days tracked            |
+-----------------------+----------------------+----------------------+------------------------------+
| RECENT CONSUMPTION SNAPSHOT (14 Days)               | QUICK BILL ESTIMATOR                         |
|                                                     | Consumption delta: 250 kWh                   |
| 35 |                █                               | Fixed Charges:     ₹50.00                    |
| 25 |      █         █                               | Tax (5%):          ₹77.50                    |
| 15 |  █ █ █ █ █ █ █ █ █ █                           | -------------------------------------------- |
|  5 |  █ █ █ █ █ █ █ █ █ █                           | Estimated Total:   ₹1,627.50                 |
|    +---------------------                           |                                              |
|      (Amber = Spikes)                               | [ Launch Bill Calculator -> ]                |
+-----------------------------------------------------+----------------------------------------------+
```

---

## 3. Screen 2: Consumption Analytics View

```
+----------------------------------------------------------------------------------------------------+
| Electricity Consumption Analytics                    Filter: [Last 30 Days ▼]   [⬇ Export CSV]     |
| Meter ID: MTR001 • Threshold: 20 kWh/day                                                           |
+----------------------------------------------------------------------------------------------------+
| [ Total Units: 310 kWh ] | [ Avg: 10 kWh/day ] | [ Peak: 32 kWh ] | [ High Spikes: 2 Days ]       |
+----------------------------------------------------------------------------------------------------+
| DAILY USAGE TREND (Bar Chart)                       | MONTHLY AGGREGATES                           |
|  [ Interactive Chart.js Canvas ]                    |  [ Aug: 220 kWh | Sep: 250 kWh ]             |
+-----------------------------------------------------+----------------------------------------------+
| DAILY READING HISTORY LOG                                                                          |
| Record ID   | Date         | Units Consumed | Anomaly Status                                       |
| CON013      | 2026-09-13   | 32 kWh         | [⚠ High Spike]                                       |
| CON012      | 2026-09-12   | 28 kWh         | [⚠ High Spike]                                       |
| CON011      | 2026-09-11   | 9 kWh          | [✔ Normal]                                           |
+----------------------------------------------------------------------------------------------------+
```

---

## 4. Screen 3: Bill Calculator & Itemized Breakdown View

```
+----------------------------------------------------------------------------------------------------+
| Automated Bill Calculator                                      [🪄 Load PRD Test Case (1200->1450)]|
| Estimate your electricity bill in under 30 seconds using configured tariff rates.                  |
+----------------------------------------------------------------------------------------------------+
| ENTER METER READINGS                                | ITEMISED CHARGE BREAKDOWN                    |
| Billing Period: [September 2026 ▼]                  | Customer: Rahul Sharma (CUS001)              |
|                                                     | Period:   September 2026                     |
| Previous Reading (kWh): [ 1200 ]                    |                                              |
| Current Reading (kWh):  [ 1450 ]                    | Units Consumed (1450 - 1200):        250 kWh |
|                                                     | Energy Charge (250 × ₹6.00):       ₹1,500.00 |
| Active Tariff: Residential Standard                 | Fixed Service Charge:                 ₹50.00 |
| Rate: ₹6/kWh | Fixed: ₹50 | Tax: 5%                 | Subtotal:                          ₹1,550.00 |
|                                                     | Electricity Duty (5%):                ₹77.50 |
| [ Calculate Estimated Bill ]                        | ============================================ |
|                                                     | TOTAL ESTIMATED BILL:              ₹1,627.50 |
|                                                     |                                              |
|                                                     | [ 💾 Save to Billing History ]  [ 🖨 Print ]  |
+-----------------------------------------------------+----------------------------------------------+
```

---

## 5. Screen 4: Billing History View

```
+----------------------------------------------------------------------------------------------------+
| Billing History & Invoices                                                     [ ⬇ Export to CSV ] |
+----------------------------------------------------------------------------------------------------+
| Search: [ Find by ID, period...      ]   Status: [ All Statuses ▼ ]   Showing: 3 record(s)         |
+----------------------------------------------------------------------------------------------------+
| Bill ID  | Period         | Meter ID | Readings      | Units   | Total Amount | Status    | Actions |
| BILL001  | September 2026 | MTR001   | 1200 -> 1450  | 250 kWh | ₹1,627.50    | Generated | [View]  |
| BILL002  | August 2026    | MTR001   | 980 -> 1200   | 220 kWh | ₹1,438.50    | Paid      | [View]  |
| BILL003  | September 2026 | MTR002   | 2100 -> 2340  | 240 kWh | ₹1,564.50    | Generated | [View]  |
+----------------------------------------------------------------------------------------------------+
```

---

## 6. Screen 5 & 6: Customer Management & Tariff Configuration (Utility Admin)

```
CUSTOMER MANAGEMENT TABLE:
+----------------------------------------------------------------------------------------------------+
| Customer ID | Customer Name | Address              | Meter ID | Readings     | Delta   | Action    |
| CUS001      | Rahul Sharma  | 42 Koramangala, BLR  | MTR001   | 1200 -> 1450 | 250 kWh | [Update]  |
| CUS002      | Priya Patel   | 108 Indiranagar, BLR | MTR002   | 2100 -> 2340 | 240 kWh | [Update]  |
| CUS003      | Amit Verma    | 15 Whitefield, BLR   | MTR003   | 980 -> 1310  | 330 kWh | [Update]  |
+----------------------------------------------------------------------------------------------------+

TARIFF CONFIGURATION PANEL:
+-----------------------------------------------------+----------------------------------------------+
| TARIFF RULES CONFIGURATION                          | LIVE PRD BENCHMARK SIMULATION                |
| Plan Name:    [ Residential Standard        ]       | Sample Units: 250 kWh (1450 - 1200)          |
| Rate per kWh: [ ₹ 6.00                      ]       | Energy Charge (250 × ₹6.00):       ₹1,500.00 |
| Fixed Charge: [ ₹ 50.00                     ]       | Fixed Charge:                         ₹50.00 |
| Tax / Duty %: [ 5.0 %                       ]       | Subtotal:                          ₹1,550.00 |
|                                                     | Electricity Tax (5%):                 ₹77.50 |
| [ 💾 Save Tariff Configuration ]                    | Total:                             ₹1,627.50 |
| [ ↺ Reset to Default Tariff ]                       |                                              |
+-----------------------------------------------------+----------------------------------------------+
```

