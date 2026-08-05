// Buttons - alerts
document.querySelector('.btn-primary')?.addEventListener('click', () => {
  alert('Go to Dashboard clicked!');
});

document.querySelector('.btn-outline-primary.btn-lg')?.addEventListener('click', () => {
  alert('View Reports clicked!');
});

// Log search filter (for audit-logs.html)
const logSearch = document.getElementById('logSearch');
if (logSearch) {
  logSearch.addEventListener('input', function () {
    const term = this.value.toLowerCase();
    document.querySelectorAll('#logsTable tbody tr').forEach(row => {
      row.style.display = row.textContent.toLowerCase().includes(term) ? '' : 'none';
    });
  });
}

// FHIR form (for fhir-validation.html)
const fhirForm = document.getElementById('fhirForm');
if (fhirForm) {
  const FHIR_API_URL = "/api/fhir/patient/validate";

  fhirForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    const payload = {
      resourceType: "Patient",
      id: document.getElementById('patientId').value.trim(),
      active: document.getElementById('active').checked,
      gender: document.getElementById('gender').value,
      birthDate: document.getElementById('birthDate').value
    };

    const resultBox = document.getElementById('resultBox');
    resultBox.className = "mt-4";
    resultBox.innerHTML = `<div class="alert alert-secondary"><i class="bi bi-hourglass-split"></i> Validating...</div>`;

    try {
      const res = await fetch(FHIR_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.status === "SUCCESS") {
        resultBox.innerHTML = `<div class="alert alert-success"><i class="bi bi-check-circle-fill"></i> <strong>${data.message}</strong></div>`;
      } else {
        const errorList = (data.errors || []).map(err => `<li>${err}</li>`).join('');
        resultBox.innerHTML = `<div class="alert alert-danger"><i class="bi bi-x-circle-fill"></i> <strong>${data.message}</strong><ul class="mb-0 mt-2">${errorList}</ul></div>`;
      }
    } catch (err) {
      resultBox.innerHTML = `<div class="alert alert-danger"><i class="bi bi-x-octagon-fill"></i> Could not reach the server. Make sure the backend API is running.</div>`;
    }
  });
}

// Consent form (for patient-consent.html)
const consentForm = document.getElementById('consentForm');
if (consentForm) {
  const CONSENT_API_URL = "/api/consent/verify";

  consentForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    const payload = {
      patientId: document.getElementById('consentPatientId').value.trim(),
      patientName: document.getElementById('patientName').value.trim(),
      consentType: document.getElementById('consentType').value,
      consentGiven: document.getElementById('consentGiven').checked,
      consentDate: document.getElementById('consentDate').value,
      expiryDate: document.getElementById('expiryDate').value || null
    };

    const resultBox = document.getElementById('consentResultBox');
    resultBox.className = "mt-4";
    resultBox.innerHTML = `<div class="alert alert-secondary"><i class="bi bi-hourglass-split"></i> Verifying...</div>`;

    try {
      const res = await fetch(CONSENT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.status === "SUCCESS") {
        resultBox.innerHTML = `<div class="alert alert-success"><i class="bi bi-check-circle-fill"></i> <strong>${data.message}</strong></div>`;
      } else {
        const errorList = (data.errors || []).map(err => `<li>${err}</li>`).join('');
        resultBox.innerHTML = `<div class="alert alert-danger"><i class="bi bi-x-circle-fill"></i> <strong>${data.message}</strong><ul class="mb-0 mt-2">${errorList}</ul></div>`;
      }
    } catch (err) {
      resultBox.innerHTML = `<div class="alert alert-danger"><i class="bi bi-x-octagon-fill"></i> Could not reach the server. Make sure the backend API is running.</div>`;
    }
  });
}