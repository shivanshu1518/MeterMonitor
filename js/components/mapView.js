/**
 * MeterMonitor - Geographic Smart Meter Map View (Leaflet.js)
 * PRD Section 6.3 Stretch Goal: "Leaflet for displaying meter or customer locations using sample coordinates"
 */
import { storage } from '../services/storage.js';

let mapInstance = null;

export function renderSmartMeterMap(container, { currentUser, onNavigate }) {
  if (!currentUser || currentUser.role !== 'billing_team') {
    throw new Error('UNAUTHORIZED_ACTION: Only Billing Team members can access the Smart Meter Geographic Map.');
  }

  const customers = storage.getCustomers().filter(c => c.role !== 'billing_team');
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
      ${customers.map(c => {
        const m = meters.find(meter => meter.meterId === c.meterId) || {};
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
                <span class="badge ${isSpike ? 'bg-warning text-dark' : 'bg-success text-white'}">
                  ${isSpike ? 'High Usage' : 'Normal Grid'}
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
      }).join('')}
    </div>
  `;

  // Initialize Leaflet Map
  setTimeout(() => {
    initLeafletMap(customers, meters, onNavigate);
  }, 100);
}

function initLeafletMap(customers, meters, onNavigate) {
  const mapElement = document.getElementById('meter-leaflet-map');
  if (!mapElement || !window.L) return;

  if (mapInstance) {
    mapInstance.remove();
    mapInstance = null;
  }

  // Center on Bengaluru
  mapInstance = window.L.map('meter-leaflet-map').setView([12.9600, 77.6600], 12);

  // Standard OpenStreetMap tiles
  window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(mapInstance);

  customers.forEach(c => {
    if (!c.coordinates) return;
    const m = meters.find(meter => meter.meterId === c.meterId) || {};
    const delta = (m.currentReading || 0) - (m.previousReading || 0);
    const isSpike = delta >= 250;

    const markerColor = isSpike ? '#f59e0b' : '#16a34a';

    const circleMarker = window.L.circleMarker(c.coordinates, {
      radius: 10,
      fillColor: markerColor,
      color: '#ffffff',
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
          <span style="display: inline-block; padding: 2px 6px; font-size: 11px; font-weight: 600; border-radius: 4px; background: ${isSpike ? '#fef3c7; color: #92400e;' : '#dcfce7; color: #166534;'}">
            ${isSpike ? 'High Consumption Alert' : 'Normal Grid Operation'}
          </span>
        </div>
      </div>
    `);
  });
}

