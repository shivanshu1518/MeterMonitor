/**
 * MeterMonitor - Analytics Engine
 * Calculates consumption trends, averages, high-usage anomalies, and Chart.js datasets.
 * Compliant with PRD Section 6.1-A, 10.7 & Feature Add-on 1.
 */

/**
 * Computes consumption analytics for a set of reading records.
 * @param {Array} readings Array of { recordId, meterId, date, unitsConsumed }
 * @param {number} threshold Daily threshold in kWh for high-consumption warning
 * @returns {object} Aggregated analytics
 */
export function computeAnalytics(readings = [], threshold = 20) {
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

  // Sort by date ascending
  const sorted = [...readings].sort((a, b) => new Date(a.date) - new Date(b.date));

  let totalUnits = 0;
  let highestRecord = null;
  const highConsumptionDays = [];

  sorted.forEach(record => {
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

/**
 * Aggregates daily readings into monthly summaries.
 * @param {Array} readings
 * @returns {Array<{ month: string, unitsConsumed: number, count: number }>}
 */
export function aggregateMonthlyConsumption(readings = []) {
  const map = {};

  readings.forEach(r => {
    const date = new Date(r.date);
    const key = date.toLocaleString('en-US', { month: 'short', year: 'numeric' });
    if (!map[key]) {
      map[key] = { month: key, unitsConsumed: 0, count: 0 };
    }
    map[key].unitsConsumed += Number(r.unitsConsumed) || 0;
    map[key].count += 1;
  });

  return Object.values(map);
}

/**
 * Generates Chart.js configuration options and datasets for daily consumption.
 * Highlights high-consumption spikes in warning amber/red.
 * @param {Array} readings
 * @param {number} threshold
 * @returns {object} Chart.js data configuration
 */
export function prepareDailyChartData(readings = [], threshold = 20) {
  const labels = readings.map(r => {
    const d = new Date(r.date);
    return `${d.getDate()} ${d.toLocaleString('en-US', { month: 'short' })}`;
  });

  const data = readings.map(r => r.unitsConsumed);

  // Dynamic colors: Blue for normal, Amber for spike >= threshold
  const backgroundColors = readings.map(r =>
    r.unitsConsumed >= threshold ? '#F59E0B' : '#2563EB'
  );

  const hoverColors = readings.map(r =>
    r.unitsConsumed >= threshold ? '#D97706' : '#1D4ED8'
  );

  return {
    labels,
    datasets: [
      {
        label: 'Daily Consumption (kWh)',
        data,
        backgroundColor: backgroundColors,
        hoverBackgroundColor: hoverColors,
        borderRadius: 4,
        borderWidth: 0
      }
    ]
  };
}

