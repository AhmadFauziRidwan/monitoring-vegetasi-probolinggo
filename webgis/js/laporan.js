/* ============================================
   LAPORAN VEGETASI — JavaScript
   Monitoring Vegetasi Kawasan Bromo
   Uses localStorage for persistent storage
   ============================================ */

const STORAGE_KEY = 'vegetasi_laporan_data';
let deleteTargetId = null;

/* ---- Initialize ---- */
document.addEventListener('DOMContentLoaded', () => {
  initForm();
  renderTable();
  setMaxDate();
});

/* ---- Set max date to today ---- */
function setMaxDate() {
  const dateInput = document.getElementById('report-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('max', today);
  }
}

/* ---- Form Initialization ---- */
function initForm() {
  const form = document.getElementById('report-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    handleSubmit();
  });

  // Clear validation on input change
  const inputs = form.querySelectorAll('input, select, textarea');
  inputs.forEach((input) => {
    input.addEventListener('input', () => {
      clearFieldError(input);
    });
    input.addEventListener('change', () => {
      clearFieldError(input);
    });
  });
}

/* ---- Clear Field Error ---- */
function clearFieldError(input) {
  input.classList.remove('invalid');
  const errorEl = document.getElementById('error-' + input.id.replace('report-', ''));
  if (errorEl) {
    errorEl.textContent = '';
  }
}

/* ---- Validate Form ---- */
function validateForm() {
  let isValid = true;
  const errors = {};

  // Nama Pelapor
  const name = document.getElementById('report-name');
  if (!name.value.trim()) {
    errors.name = 'Nama pelapor wajib diisi!';
    name.classList.add('invalid');
    isValid = false;
  }

  // Kecamatan
  const district = document.getElementById('report-district');
  if (!district.value) {
    errors.district = 'Kecamatan wajib dipilih!';
    district.classList.add('invalid');
    isValid = false;
  }

  // Kondisi Vegetasi
  const condition = document.getElementById('report-condition');
  if (!condition.value) {
    errors.condition = 'Kondisi vegetasi wajib dipilih!';
    condition.classList.add('invalid');
    isValid = false;
  }

  // Tanggal Pengamatan
  const date = document.getElementById('report-date');
  if (!date.value) {
    errors.date = 'Tanggal pengamatan wajib diisi!';
    date.classList.add('invalid');
    isValid = false;
  } else {
    const selectedDate = new Date(date.value);
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    if (selectedDate > today) {
      errors.date = 'Tanggal pengamatan tidak boleh melebihi hari ini!';
      date.classList.add('invalid');
      isValid = false;
    }
  }

  // Deskripsi
  const description = document.getElementById('report-description');
  if (!description.value.trim()) {
    errors.description = 'Deskripsi laporan wajib diisi!';
    description.classList.add('invalid');
    isValid = false;
  }

  // Display errors
  Object.keys(errors).forEach((key) => {
    const errorEl = document.getElementById('error-' + key);
    if (errorEl) {
      errorEl.textContent = errors[key];
    }
  });

  return isValid;
}

/* ---- Handle Submit ---- */
function handleSubmit() {
  // Clear previous notifications
  hideNotification();

  if (!validateForm()) {
    showNotification('Terdapat kesalahan pada form. Periksa kembali data yang dimasukkan.', 'error');
    return;
  }

  const report = {
    id: Date.now().toString(),
    name: document.getElementById('report-name').value.trim(),
    district: document.getElementById('report-district').value,
    condition: document.getElementById('report-condition').value,
    date: document.getElementById('report-date').value,
    description: document.getElementById('report-description').value.trim(),
    createdAt: new Date().toISOString(),
  };

  // Save to localStorage
  const reports = getReports();
  reports.push(report);
  saveReports(reports);

  // Show success notification
  showNotification('Laporan berhasil dikirim!', 'success');

  // Reset form
  document.getElementById('report-form').reset();
  clearAllErrors();

  // Re-render table
  renderTable();
}

/* ---- Notification ---- */
function showNotification(message, type) {
  const el = document.getElementById('form-notification');
  if (!el) return;

  el.className = 'notification notification--' + type;
  
  let icon = '';
  if (type === 'success') {
    icon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>';
  } else if (type === 'error') {
    icon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>';
  }
  
  el.innerHTML = icon + '<span data-testid="notification-message">' + message + '</span>';
  el.classList.remove('hidden');

  // Auto-hide after 5 seconds
  setTimeout(() => {
    hideNotification();
  }, 5000);
}

function hideNotification() {
  const el = document.getElementById('form-notification');
  if (el) {
    el.classList.add('hidden');
  }
}

/* ---- Clear All Errors ---- */
function clearAllErrors() {
  const errorEls = document.querySelectorAll('.form-error');
  errorEls.forEach((el) => { el.textContent = ''; });

  const invalidEls = document.querySelectorAll('.invalid');
  invalidEls.forEach((el) => { el.classList.remove('invalid'); });
}

/* ---- Reset Form ---- */
function resetForm() {
  document.getElementById('report-form').reset();
  clearAllErrors();
  hideNotification();
}

/* ---- localStorage Helpers ---- */
function getReports() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.warn('Failed to read reports from localStorage:', e);
    return [];
  }
}

function saveReports(reports) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
  } catch (e) {
    console.warn('Failed to save reports to localStorage:', e);
  }
}

/* ---- Render Table ---- */
function renderTable() {
  const reports = getReports();
  const tbody = document.getElementById('report-tbody');
  const table = document.getElementById('report-table');
  const emptyState = document.getElementById('empty-state');
  const countEl = document.getElementById('report-count');

  if (!tbody) return;

  if (countEl) {
    countEl.textContent = reports.length + ' Laporan';
  }

  if (reports.length === 0) {
    table.style.display = 'none';
    emptyState.style.display = 'block';
    return;
  }

  table.style.display = 'table';
  emptyState.style.display = 'none';

  tbody.innerHTML = '';

  reports.forEach((report, index) => {
    const tr = document.createElement('tr');
    tr.setAttribute('data-testid', 'report-row-' + index);

    const conditionClass = getConditionClass(report.condition);
    const formattedDate = formatDate(report.date);
    const truncDesc = report.description.length > 50 
      ? report.description.substring(0, 50) + '...' 
      : report.description;

    tr.innerHTML = 
      '<td>' + (index + 1) + '</td>' +
      '<td>' + escapeHtml(report.name) + '</td>' +
      '<td>' + escapeHtml(report.district) + '</td>' +
      '<td><span class="condition-badge ' + conditionClass + '">' + escapeHtml(report.condition) + '</span></td>' +
      '<td>' + formattedDate + '</td>' +
      '<td title="' + escapeHtml(report.description) + '">' + escapeHtml(truncDesc) + '</td>' +
      '<td><div class="action-cell">' +
        '<button class="action-btn action-btn--detail" data-testid="detail-btn-' + index + '" onclick="showDetail(\'' + report.id + '\')">' +
          '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>' +
          'Detail' +
        '</button>' +
        '<button class="action-btn action-btn--delete" data-testid="delete-btn-' + index + '" onclick="showDeleteConfirm(\'' + report.id + '\')">' +
          '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>' +
          'Hapus' +
        '</button>' +
      '</div></td>';

    tbody.appendChild(tr);
  });
}

/* ---- Condition Badge Class ---- */
function getConditionClass(condition) {
  const map = {
    'Vegetasi Baik': 'condition-badge--baik',
    'Vegetasi Sedang': 'condition-badge--sedang',
    'Vegetasi Rendah': 'condition-badge--rendah',
    'Terjadi Penurunan Vegetasi': 'condition-badge--penurunan',
  };
  return map[condition] || '';
}

/* ---- Format Date ---- */
function formatDate(dateStr) {
  if (!dateStr) return '-';
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const d = new Date(dateStr);
  return d.getDate() + ' ' + months[d.getMonth()] + ' ' + d.getFullYear();
}

/* ---- Escape HTML ---- */
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/* ---- Show Detail Modal ---- */
function showDetail(id) {
  const reports = getReports();
  const report = reports.find((r) => r.id === id);
  if (!report) return;

  const modal = document.getElementById('detail-modal');
  const body = document.getElementById('modal-body');

  const conditionClass = getConditionClass(report.condition);

  body.innerHTML = 
    '<div class="detail-row"><div class="detail-label">Nama Pelapor</div><div class="detail-value">' + escapeHtml(report.name) + '</div></div>' +
    '<div class="detail-row"><div class="detail-label">Kecamatan</div><div class="detail-value">' + escapeHtml(report.district) + '</div></div>' +
    '<div class="detail-row"><div class="detail-label">Kondisi Vegetasi</div><div class="detail-value"><span class="condition-badge ' + conditionClass + '">' + escapeHtml(report.condition) + '</span></div></div>' +
    '<div class="detail-row"><div class="detail-label">Tanggal Pengamatan</div><div class="detail-value">' + formatDate(report.date) + '</div></div>' +
    '<div class="detail-row"><div class="detail-label">Deskripsi Laporan</div><div class="detail-value">' + escapeHtml(report.description) + '</div></div>' +
    '<div class="detail-row"><div class="detail-label">Waktu Pengiriman</div><div class="detail-value">' + new Date(report.createdAt).toLocaleString('id-ID') + '</div></div>';

  modal.style.display = 'flex';
}

/* ---- Close Detail Modal ---- */
function closeModal() {
  const modal = document.getElementById('detail-modal');
  if (modal) modal.style.display = 'none';
}

/* ---- Show Delete Confirmation ---- */
function showDeleteConfirm(id) {
  deleteTargetId = id;
  const reports = getReports();
  const report = reports.find((r) => r.id === id);
  
  const msg = document.getElementById('delete-message');
  if (msg && report) {
    msg.textContent = 'Apakah Anda yakin ingin menghapus laporan dari "' + report.name + '" di Kecamatan ' + report.district + '?';
  }

  const modal = document.getElementById('delete-modal');
  if (modal) modal.style.display = 'flex';
}

/* ---- Close Delete Modal ---- */
function closeDeleteModal() {
  const modal = document.getElementById('delete-modal');
  if (modal) modal.style.display = 'none';
  deleteTargetId = null;
}

/* ---- Confirm Delete ---- */
function confirmDelete() {
  if (!deleteTargetId) return;

  let reports = getReports();
  reports = reports.filter((r) => r.id !== deleteTargetId);
  saveReports(reports);

  closeDeleteModal();
  renderTable();
  showNotification('Laporan berhasil dihapus.', 'warning');
}

/* ---- Close modal on overlay click ---- */
document.addEventListener('click', (e) => {
  if (e.target.id === 'detail-modal') closeModal();
  if (e.target.id === 'delete-modal') closeDeleteModal();
});

/* ---- Close modal on Escape key ---- */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    closeDeleteModal();
  }
});
