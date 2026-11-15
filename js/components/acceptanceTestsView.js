/**
 * MeterMonitor - Acceptance Test View Component
 */
import { runAllAcceptanceTests } from '../../tests/acceptanceTests.js';

export function renderAcceptanceTestsView(container) {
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
    const tbody = container.querySelector('#test-results-tbody');
    const statusBadge = container.querySelector('#test-status-badge');
    const timeLabel = container.querySelector('#test-time-label');

    const startTime = performance.now();
    const results = runAllAcceptanceTests();
    const totalTime = (performance.now() - startTime).toFixed(1);

    const allPassed = results.every(r => r.passed);
    const passedCount = results.filter(r => r.passed).length;

    statusBadge.className = allPassed ? 'badge bg-success ms-2' : 'badge bg-danger ms-2';
    statusBadge.textContent = `${passedCount}/${results.length} PASSED`;
    timeLabel.textContent = `Completed in ${totalTime} ms`;

    tbody.innerHTML = results.map(r => `
      <tr>
        <td>
          ${r.passed 
            ? '<i class="bi bi-check-circle-fill text-success fs-5"></i>' 
            : '<i class="bi bi-x-circle-fill text-danger fs-5"></i>'
          }
        </td>
        <td>
          <strong>${r.name}</strong>
        </td>
        <td><code>${r.duration} ms</code></td>
        <td>
          ${r.passed 
            ? '<span class="text-success small fw-semibold">Passed &bull; Exact formula & state match</span>' 
            : `<span class="text-danger small fw-semibold">${r.error}</span>`
          }
        </td>
      </tr>
    `).join('');
  }

  execute();

  container.querySelector('#btn-re-run-tests')?.addEventListener('click', execute);
}

