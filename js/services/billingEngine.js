/**
 * MeterMonitor - Billing Engine
 * Centralized calculation & validation engine.
 * Compliant with PRD Section 6.1-B, 17.2, 22 & 24.
 */

/**
 * Validates meter readings.
 * @param {number|string} previous
 * @param {number|string} current
 * @returns {{ valid: boolean, error?: string }}
 */
export function validateReadings(previous, current) {
  if (previous === undefined || previous === null || previous === '' ||
      current === undefined || current === null || current === '') {
    return { valid: false, error: 'Please enter both meter readings.' };
  }

  const prev = Number(previous);
  const curr = Number(current);

  if (isNaN(prev) || isNaN(curr)) {
    return { valid: false, error: 'Meter readings must be valid numbers.' };
  }

  if (prev < 0 || curr < 0) {
    return { valid: false, error: 'Meter readings cannot be negative values.' };
  }

  if (curr < prev) {
    return {
      valid: false,
      error: 'Current reading cannot be less than the previous reading.'
    };
  }

  return { valid: true };
}

/**
 * Validates tariff configuration.
 * @param {object} tariff
 * @returns {{ valid: boolean, error?: string }}
 */
export function validateTariff(tariff) {
  if (!tariff) {
    return { valid: false, error: 'Tariff settings are missing.' };
  }

  const rate = Number(tariff.ratePerUnit);
  const fixed = Number(tariff.fixedCharge);
  const tax = Number(tariff.taxPercentage);

  if (isNaN(rate) || rate <= 0) {
    return { valid: false, error: 'Tariff rate must be greater than zero.' };
  }

  if (isNaN(fixed) || fixed < 0) {
    return { valid: false, error: 'Fixed charge cannot be negative.' };
  }

  if (isNaN(tax) || tax < 0 || tax > 100) {
    return { valid: false, error: 'Tax percentage must be between 0% and 100%.' };
  }

  return { valid: true };
}

/**
 * Single reusable function for bill calculation.
 * PRD Formula:
 *  Units Consumed = Current Reading - Previous Reading
 *  Energy Charge  = Units Consumed * Tariff Rate
 *  Subtotal       = Energy Charge + Fixed Charge
 *  Tax            = Subtotal * (Tax Percentage / 100)
 *  Total Amount   = Subtotal + Tax
 *
 * @param {object} params
 * @param {number} params.previousReading
 * @param {number} params.currentReading
 * @param {number} params.ratePerUnit
 * @param {number} [params.fixedCharge=0]
 * @param {number} [params.taxPercentage=0]
 * @returns {object} Calculated bill breakdown
 */
export function calculateBill({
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

/**
 * Formats a monetary number with currency symbol and 2 decimals.
 * @param {number} amount
 * @param {string} [symbol='₹']
 * @returns {string} e.g. "₹1,627.50"
 */
export function formatCurrency(amount, symbol = '₹') {
  if (amount === undefined || amount === null || isNaN(amount)) return `${symbol}0.00`;
  const formatted = Number(amount).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  return `${symbol}${formatted}`;
}

