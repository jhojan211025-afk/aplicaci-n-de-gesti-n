// Data storage
let loans = JSON.parse(localStorage.getItem('loans')) || [];
let employees = JSON.parse(localStorage.getItem('employees')) || [
    'Jane Foster - Marketing',
    'Mark Davies - Engineering',
    'Chloe Smith - HR',
    'Liam O\'Brien - R&D',
    'Sarah Chen - IT',
    'John Doe - Finance',
    'Maria Garcia - Operations',
    'David Wilson - Sales'
];
let devices = JSON.parse(localStorage.getItem('devices')) || [
    { id: 1, type: 'Mouse', brand: 'Logitech MX', serial: 'MOU-001', status: 'available' },
    { id: 2, type: 'Mouse', brand: 'Razer DeathAdder', serial: 'MOU-002', status: 'available' },
    { id: 3, type: 'Keyboard', brand: 'Apple Magic', serial: 'KEY-001', status: 'available' },
    { id: 4, type: 'Keyboard', brand: 'Mechanical RGB', serial: 'KEY-002', status: 'available' },
    { id: 5, type: 'Charger', brand: 'MacBook Pro', serial: 'CHG-001', status: 'available' },
    { id: 6, type: 'Charger', brand: 'USB-C Universal', serial: 'CHG-002', status: 'available' },
    { id: 7, type: 'Headset', brand: 'Jabra 75', serial: 'HDS-001', status: 'available' },
    { id: 8, type: 'Headset', brand: 'Sony WH-1000', serial: 'HDS-002', status: 'available' },
    { id: 9, type: 'Monitor', brand: 'Dell 27"', serial: 'MON-001', status: 'available' },
    { id: 10, type: 'Webcam', brand: 'Logitech C920', serial: 'WCM-001', status: 'available' },
    { id: 11, type: 'USB Hub', brand: 'Anker 7-port', serial: 'UHB-001', status: 'available' },
    { id: 12, type: 'Cable', brand: 'HDMI 2m', serial: 'CBL-001', status: 'available' }
];
let settings = JSON.parse(localStorage.getItem('settings')) || {
    alerts: true,
    alertDays: 1,
    defaultTime: 24
};

// Device icons
const deviceIcons = {
    'Mouse': '🖱️',
    'Keyboard': '⌨️',
    'Charger': '🔋',
    'Headset': '🎧',
    'Monitor': '🖥️',
    'Webcam': '📷',
    'USB Hub': '🔌',
    'Cable': '🔗'
};

// Time unit conversions to milliseconds
const timeUnits = {
    minutes: 60 * 1000,
    hours: 60 * 60 * 1000,
    days: 24 * 60 * 60 * 1000,
    months: 30 * 24 * 60 * 60 * 1000,
    years: 365 * 24 * 60 * 60 * 1000
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadSettings();
    updateStats();
    renderLoansTable();
    renderEmployeesTable();
    renderDevicesTable();
    renderInventoryTable();
    checkPendingReturns();
    setupEventListeners();
    setDefaultDate();
    updateTimePreview();
    updateReports();
    applyTranslations();
});

// Setup event listeners
function setupEventListeners() {
    const borrowerInput = document.getElementById('borrowerInput');
    const autocomplete = document.getElementById('borrowerAutocomplete');

    borrowerInput.addEventListener('input', (e) => {
        const value = e.target.value.toLowerCase();
        if (value.length < 1) {
            autocomplete.style.display = 'none';
            return;
        }

        const filtered = employees.filter(emp =>
            emp.toLowerCase().includes(value)
        );

        if (filtered.length > 0) {
            autocomplete.innerHTML = filtered.map(emp =>
                `<div class="autocomplete-item" onclick="selectEmployee('${emp}')">${emp}</div>`
            ).join('');
            autocomplete.style.display = 'block';
        } else {
            autocomplete.style.display = 'none';
        }
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.form-group')) {
            autocomplete.style.display = 'none';
        }
    });

    document.getElementById('menuBtn').addEventListener('click', toggleSidebar);

    // Sidebar navigation
    document.querySelectorAll('.sidebar-item').forEach(item => {
        item.addEventListener('click', function() {
            document.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            
            const section = this.dataset.section;
            showSection(section);
        });
    });

    // Close modal on outside click
    document.getElementById('historyModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeHistory();
        }
    });
    
    document.getElementById('editReturnModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeEditReturnModal();
        }
    });

    // Time unit change listeners
    document.getElementById('returnTime').addEventListener('input', updateTimePreview);
    document.getElementById('timeUnit').addEventListener('change', updateTimePreview);
}

// Update time preview
function updateTimePreview() {
    const value = parseInt(document.getElementById('returnTime').value) || 0;
    const unit = document.getElementById('timeUnit').value;
    const preview = document.getElementById('timePreview');
    
    const unitNames = {
        minutes: 'minuto(s)',
        hours: 'hora(s)',
        days: 'día(s)',
        months: 'mes(es)',
        years: 'año(s)'
    };
    
    // Convert to readable format
    let display = '';
    const totalMinutes = unit === 'minutes' ? value : 
                         unit === 'hours' ? value * 60 :
                         unit === 'days' ? value * 24 * 60 :
                         unit === 'months' ? value * 30 * 24 * 60 :
                         value * 365 * 24 * 60;
    
    if (totalMinutes < 60) {
        display = `${totalMinutes} minuto(s)`;
    } else if (totalMinutes < 1440) {
        const hours = Math.floor(totalMinutes / 60);
        const mins = totalMinutes % 60;
        display = mins > 0 ? `${hours} hora(s) y ${mins} minuto(s)` : `${hours} hora(s)`;
    } else if (totalMinutes < 43200) {
        const days = Math.floor(totalMinutes / 1440);
        const hours = Math.floor((totalMinutes % 1440) / 60);
        display = hours > 0 ? `${days} día(s) y ${hours} hora(s)` : `${days} día(s)`;
    } else if (totalMinutes < 525600) {
        const months = Math.floor(totalMinutes / 43200);
        const days = Math.floor((totalMinutes % 43200) / 1440);
        display = days > 0 ? `${months} mes(es) y ${days} día(s)` : `${months} mes(es)`;
    } else {
        const years = Math.floor(totalMinutes / 525600);
        const months = Math.floor((totalMinutes % 525600) / 43200);
        display = months > 0 ? `${years} año(s) y ${months} mes(es)` : `${years} año(s)`;
    }
    
    preview.textContent = `= ${display}`;
}

// Show section
function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.style.display = 'none';
    });
    
    // Show selected section
    const sectionId = sectionName + 'Section';
    const section = document.getElementById(sectionId);
    if (section) {
        section.style.display = 'block';
    }
    
    // Update sidebar active state
    document.querySelectorAll('.sidebar-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.section === sectionName) {
            item.classList.add('active');
        }
    });
    
    // Refresh data based on section
    if (sectionName === 'reports') {
        updateReports();
    } else if (sectionName === 'inventory') {
        renderInventoryTable();
    }
}

// Set default date (tomorrow)
function setDefaultDate() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById('returnDate').value = tomorrow.toISOString().split('T')[0];
}

// Select employee from autocomplete
function selectEmployee(employee) {
    document.getElementById('borrowerInput').value = employee;
    document.getElementById('borrowerAutocomplete').style.display = 'none';
}

// Toggle sidebar
function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('active');
}

// Add new employee
function addEmployee() {
    const name = document.getElementById('newEmployeeName').value.trim();
    const dept = document.getElementById('newEmployeeDept').value;
    
    if (!name || !dept) {
        alert('Por favor complete todos los campos');
        return;
    }
    
    const employee = `${name} - ${dept}`;
    if (employees.includes(employee)) {
        alert('Este empleado ya existe');
        return;
    }
    
    employees.push(employee);
    localStorage.setItem('employees', JSON.stringify(employees));
    
    document.getElementById('newEmployeeName').value = '';
    document.getElementById('newEmployeeDept').value = '';
    
    renderEmployeesTable();
    alert('Empleado agregado exitosamente');
}

// Delete employee
function deleteEmployee(index) {
    if (confirm('¿Está seguro de eliminar este empleado?')) {
        employees.splice(index, 1);
        localStorage.setItem('employees', JSON.stringify(employees));
        renderEmployeesTable();
    }
}

// Render employees table
function renderEmployeesTable() {
    const tbody = document.getElementById('employeesTableBody');
    
    if (employees.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align: center; padding: 20px;">No hay empleados registrados</td></tr>';
        return;
    }
    
    tbody.innerHTML = employees.map((emp, index) => {
        const parts = emp.split(' - ');
        const name = parts[0] || emp;
        const dept = parts[1] || 'Sin departamento';
        const activeLoans = loans.filter(l => l.status === 'active' && l.borrower === emp).length;
        
        return `
            <tr>
                <td>${name}</td>
                <td>${dept}</td>
                <td><span class="status-badge ${activeLoans > 0 ? 'status-active' : 'status-returned'}">${activeLoans}</span></td>
                <td>
                    <button class="action-btn danger-btn" onclick="deleteEmployee(${index})">🗑️</button>
                </td>
            </tr>
        `;
    }).join('');
}

// Add new device
function addDevice() {
    const type = document.getElementById('newDeviceType').value;
    const brand = document.getElementById('newDeviceBrand').value.trim();
    const serial = document.getElementById('newDeviceSerial').value.trim();
    
    if (!type || !brand || !serial) {
        alert('Por favor complete todos los campos');
        return;
    }
    
    if (devices.find(d => d.serial === serial)) {
        alert('Este número de serie ya existe');
        return;
    }
    
    devices.push({
        id: Date.now(),
        type: type,
        brand: brand,
        serial: serial,
        status: 'available'
    });
    
    localStorage.setItem('devices', JSON.stringify(devices));
    
    document.getElementById('newDeviceType').value = '';
    document.getElementById('newDeviceBrand').value = '';
    document.getElementById('newDeviceSerial').value = '';
    
    renderDevicesTable();
    alert('Dispositivo agregado exitosamente');
}

// Delete device
function deleteDevice(index) {
    if (confirm('¿Está seguro de eliminar este dispositivo?')) {
        devices.splice(index, 1);
        localStorage.setItem('devices', JSON.stringify(devices));
        renderDevicesTable();
    }
}

// Render devices table
function renderDevicesTable() {
    const tbody = document.getElementById('devicesTableBody');
    
    if (devices.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 20px;">No hay dispositivos registrados</td></tr>';
        return;
    }
    
    tbody.innerHTML = devices.map((device, index) => {
        const statusClass = device.status === 'available' ? 'status-active' : 'status-overdue';
        const statusText = device.status === 'available' ? 'Disponible' : 'En préstamo';
        
        return `
            <tr>
                <td>
                    <div class="device-cell">
                        <span>${deviceIcons[device.type] || '📦'}</span>
                        <span>${device.type}</span>
                    </div>
                </td>
                <td>${device.brand}</td>
                <td>${device.serial}</td>
                <td><span class="status-badge ${statusClass}">${statusText}</span></td>
                <td>
                    <button class="action-btn danger-btn" onclick="deleteDevice(${index})">🗑️</button>
                </td>
            </tr>
        `;
    }).join('');
}

// Render inventory table
function renderInventoryTable() {
    const tbody = document.getElementById('inventoryTableBody');
    const deviceTypes = ['Mouse', 'Keyboard', 'Headset', 'Charger', 'Monitor', 'Webcam', 'USB Hub', 'Cable'];
    
    // Update individual counts
    deviceTypes.forEach(type => {
        const count = devices.filter(d => d.type === type).length;
        const elementId = `inventory${type.replace(/\s+/g, '')}`;
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = count;
        }
    });
    
    tbody.innerHTML = deviceTypes.map(type => {
        const total = devices.filter(d => d.type === type).length;
        const loaned = loans.filter(l => l.status === 'active' && l.device === type).length;
        const available = total - loaned;
        const percentage = total > 0 ? Math.round((available / total) * 100) : 0;
        
        return `
            <tr>
                <td>
                    <div class="device-cell">
                        <span>${deviceIcons[type] || '📦'}</span>
                        <span>${type}</span>
                    </div>
                </td>
                <td>${total}</td>
                <td style="color: var(--success-color);">${available}</td>
                <td style="color: var(--warning-color);">${loaned}</td>
                <td>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${percentage}%; background: ${percentage > 50 ? 'var(--success-color)' : 'var(--warning-color)'}"></div>
                    </div>
                    <span>${percentage}%</span>
                </td>
            </tr>
        `;
    }).join('');
}

// Log new loan
function logLoan() {
    const device = document.getElementById('deviceSelect').value;
    const borrower = document.getElementById('borrowerInput').value;
    const returnDate = document.getElementById('returnDate').value;
    const returnTime = document.getElementById('returnTime').value;
    const timeUnit = document.getElementById('timeUnit').value;

    if (!device || !borrower || !returnDate) {
        alert('Por favor complete todos los campos');
        return;
    }

    // Calculate expected return date based on time unit
    const now = new Date();
    const timeValue = parseInt(returnTime);
    let expectedReturn = new Date(returnDate);
    
    // Add the time unit to the return date
    if (timeUnit === 'minutes') {
        expectedReturn = new Date(expectedReturn.getTime() + timeValue * timeUnits.minutes);
    } else if (timeUnit === 'hours') {
        expectedReturn = new Date(expectedReturn.getTime() + timeValue * timeUnits.hours);
    } else if (timeUnit === 'days') {
        expectedReturn = new Date(expectedReturn.getTime() + timeValue * timeUnits.days);
    } else if (timeUnit === 'months') {
        expectedReturn.setMonth(expectedReturn.getMonth() + timeValue);
    } else if (timeUnit === 'years') {
        expectedReturn.setFullYear(expectedReturn.getFullYear() + timeValue);
    }

    const loan = {
        id: Date.now(),
        device: device,
        borrower: borrower,
        loanDate: now.toISOString(),
        expectedReturn: expectedReturn.toISOString(),
        returnTimeValue: timeValue,
        returnTimeUnit: timeUnit,
        status: 'active'
    };

    loans.push(loan);
    saveLoans();
    updateStats();
    renderLoansTable();
    checkPendingReturns();
    clearForm();
    addNotification(`Nuevo préstamo: ${device} a ${borrower}`);
    
    alert('Préstamo registrado exitosamente');
}

// Clear form
function clearForm() {
    document.getElementById('deviceSelect').value = '';
    document.getElementById('borrowerInput').value = '';
    setDefaultDate();
    document.getElementById('returnTime').value = settings.defaultTime || '24';
}

// Mark as returned
function markAsReturned(loanId) {
    const loan = loans.find(l => l.id === loanId);
    if (loan) {
        loan.status = 'returned';
        loan.returnDate = new Date().toISOString();
        saveLoans();
        updateStats();
        renderLoansTable();
        checkPendingReturns();
        addNotification(`Devolución: ${loan.device} por ${loan.borrower}`);
    }
}

// Current loan being edited
let currentEditLoanId = null;

// Open edit return modal
function openEditReturnModal(loanId) {
    currentEditLoanId = loanId;
    const loan = loans.find(l => l.id === loanId);
    
    if (!loan) return;
    
    // Fill modal with current data
    document.getElementById('editDeviceIcon').textContent = deviceIcons[loan.device] || '📦';
    document.getElementById('editDeviceName').textContent = loan.device;
    document.getElementById('editBorrowerName').textContent = loan.borrower;
    
    // Set current return date
    const returnDate = new Date(loan.expectedReturn);
    document.getElementById('editReturnDate').value = returnDate.toISOString().split('T')[0];
    document.getElementById('currentReturnDate').textContent = returnDate.toLocaleDateString('es-ES', {
        day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
    
    // Set time values
    document.getElementById('editReturnTime').value = loan.returnTimeValue || 24;
    document.getElementById('editTimeUnit').value = loan.returnTimeUnit || 'hours';
    
    updateEditTimePreview();
    
    // Add event listeners for preview
    document.getElementById('editReturnTime').oninput = updateEditTimePreview;
    document.getElementById('editTimeUnit').onchange = updateEditTimePreview;
    
    // Show modal
    document.getElementById('editReturnModal').classList.add('active');
}

// Close edit return modal
function closeEditReturnModal() {
    document.getElementById('editReturnModal').classList.remove('active');
    currentEditLoanId = null;
}

// Update edit time preview
function updateEditTimePreview() {
    const value = parseInt(document.getElementById('editReturnTime').value) || 0;
    const unit = document.getElementById('editTimeUnit').value;
    const preview = document.getElementById('editTimePreview');
    
    const totalMinutes = unit === 'minutes' ? value : 
                         unit === 'hours' ? value * 60 :
                         unit === 'days' ? value * 24 * 60 :
                         unit === 'months' ? value * 30 * 24 * 60 :
                         value * 365 * 24 * 60;
    
    let display = '';
    if (totalMinutes < 60) {
        display = `${totalMinutes} minuto(s)`;
    } else if (totalMinutes < 1440) {
        const hours = Math.floor(totalMinutes / 60);
        const mins = totalMinutes % 60;
        display = mins > 0 ? `${hours} hora(s) y ${mins} minuto(s)` : `${hours} hora(s)`;
    } else if (totalMinutes < 43200) {
        const days = Math.floor(totalMinutes / 1440);
        const hours = Math.floor((totalMinutes % 1440) / 60);
        display = hours > 0 ? `${days} día(s) y ${hours} hora(s)` : `${days} día(s)`;
    } else if (totalMinutes < 525600) {
        const months = Math.floor(totalMinutes / 43200);
        const days = Math.floor((totalMinutes % 43200) / 1440);
        display = days > 0 ? `${months} mes(es) y ${days} día(s)` : `${months} mes(es)`;
    } else {
        const years = Math.floor(totalMinutes / 525600);
        const months = Math.floor((totalMinutes % 525600) / 43200);
        display = months > 0 ? `${years} año(s) y ${months} mes(es)` : `${years} año(s)`;
    }
    
    preview.textContent = `= ${display}`;
}

// Save edited return
function saveEditReturn() {
    if (!currentEditLoanId) return;
    
    const loan = loans.find(l => l.id === currentEditLoanId);
    if (!loan) return;
    
    const returnDate = document.getElementById('editReturnDate').value;
    const timeValue = parseInt(document.getElementById('editReturnTime').value) || 24;
    const timeUnit = document.getElementById('editTimeUnit').value;
    
    if (!returnDate) {
        alert('Seleccione una fecha');
        return;
    }
    
    // Calculate new expected return date
    let newExpectedReturn = new Date(returnDate);
    
    if (timeUnit === 'minutes') {
        newExpectedReturn = new Date(newExpectedReturn.getTime() + timeValue * timeUnits.minutes);
    } else if (timeUnit === 'hours') {
        newExpectedReturn = new Date(newExpectedReturn.getTime() + timeValue * timeUnits.hours);
    } else if (timeUnit === 'days') {
        newExpectedReturn = new Date(newExpectedReturn.getTime() + timeValue * timeUnits.days);
    } else if (timeUnit === 'months') {
        newExpectedReturn.setMonth(newExpectedReturn.getMonth() + timeValue);
    } else if (timeUnit === 'years') {
        newExpectedReturn.setFullYear(newExpectedReturn.getFullYear() + timeValue);
    }
    
    // Update loan
    loan.expectedReturn = newExpectedReturn.toISOString();
    loan.returnTimeValue = timeValue;
    loan.returnTimeUnit = timeUnit;
    
    saveLoans();
    updateStats();
    renderLoansTable();
    checkPendingReturns();
    closeEditReturnModal();
    
    addNotification(`Fecha modificada: ${loan.device} - Nueva fecha: ${newExpectedReturn.toLocaleDateString('es-ES')}`);
    alert('Fecha de devolución actualizada exitosamente');
}

// Update statistics
function updateStats() {
    const activeLoans = loans.filter(l => l.status === 'active').length;
    const pendingReturns = loans.filter(l => {
        if (l.status !== 'active') return false;
        return new Date(l.expectedReturn) < new Date();
    }).length;
    const uniqueBorrowers = new Set(loans.filter(l => l.status === 'active').map(l => l.borrower)).size;

    document.getElementById('activeLoans').textContent = activeLoans;
    document.getElementById('pendingReturns').textContent = pendingReturns;
    document.getElementById('borrowers').textContent = uniqueBorrowers;
}

// Render loans table
function renderLoansTable() {
    const tbody = document.getElementById('loansTableBody');
    const activeLoans = loans.filter(l => l.status === 'active');

    if (activeLoans.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 30px; color: var(--text-secondary);">No hay préstamos activos</td></tr>';
    } else {
        tbody.innerHTML = activeLoans.map(loan => {
            const loanDate = new Date(loan.loanDate).toLocaleDateString('es-ES', {
                month: 'short', day: 'numeric', year: 'numeric'
            });
            const expectedReturn = new Date(loan.expectedReturn).toLocaleDateString('es-ES', {
                month: 'short', day: 'numeric', year: 'numeric'
            });
            const isOverdue = new Date(loan.expectedReturn) < new Date();
            const statusClass = isOverdue ? 'status-overdue' : 'status-active';
            const statusText = isOverdue ? 'Vencido' : 'Activo';
            
            // Format time with unit
            const timeUnitLabels = {
                minutes: 'min',
                hours: 'h',
                days: 'd',
                months: 'm',
                years: 'a'
            };
            const timeUnitLabel = timeUnitLabels[loan.returnTimeUnit] || 'h';
            const timeDisplay = `${loan.returnTimeValue || 24}${timeUnitLabel}`;

            return `
                <tr>
                    <td>
                        <div class="device-cell">
                            <div class="device-icon">${deviceIcons[loan.device] || '📦'}</div>
                            <div>
                                <div>${loan.device}</div>
                                <div style="font-size: 11px; color: var(--text-secondary);">#${loan.id.toString().slice(-4)} · ${timeDisplay}</div>
                            </div>
                        </div>
                    </td>
                    <td>${loan.borrower}</td>
                    <td>${loanDate}</td>
                    <td>${expectedReturn}</td>
                    <td><span class="status-badge ${statusClass}">${statusText}</span></td>
                    <td>
                        <div class="action-buttons">
                            <button class="action-btn edit-btn" onclick="openEditReturnModal(${loan.id})">📅 Editar</button>
                            <button class="action-btn return-btn" onclick="markAsReturned(${loan.id})">Marcar Devuelto</button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    }

    document.getElementById('showingCount').textContent = `Mostrando 1-${activeLoans.length} de ${activeLoans.length}`;
}

// Check pending returns and show alert
function checkPendingReturns() {
    const now = new Date();
    const pendingLoans = loans.filter(loan => {
        if (loan.status !== 'active') return false;
        const expectedReturn = new Date(loan.expectedReturn);
        const diffMs = expectedReturn - now;
        const unitMs = timeUnits[loan.returnTimeUnit || 'hours'] || timeUnits.hours;
        const timeValue = loan.returnTimeValue || 24;
        return diffMs > 0 && diffMs < (unitMs * timeValue * 0.5);
    });

    const overdueLoans = loans.filter(loan => {
        if (loan.status !== 'active') return false;
        return new Date(loan.expectedReturn) < now;
    });

    const alertDiv = document.getElementById('pendingAlert');
    const pendingList = document.getElementById('pendingList');
    const badge = document.getElementById('notificationBadge');

    const totalPending = pendingLoans.length + overdueLoans.length;
    badge.textContent = totalPending;

    if (totalPending > 0) {
        alertDiv.style.display = 'block';
        let html = '';

        overdueLoans.forEach(loan => {
            html += `
                <div class="alert-item">
                    <div class="alert-device">
                        <span>${deviceIcons[loan.device] || '📦'}</span>
                        <span>${loan.device}</span>
                    </div>
                    <div class="alert-info">
                        <div>Último usuario: ${loan.borrower}</div>
                        <div style="color: var(--danger-color);">Vencido</div>
                    </div>
                </div>
            `;
        });

        pendingLoans.forEach(loan => {
            const expectedReturn = new Date(loan.expectedReturn);
            const diffMs = expectedReturn - now;
            const timeLeft = formatTimeRemaining(diffMs);
            html += `
                <div class="alert-item">
                    <div class="alert-device">
                        <span>${deviceIcons[loan.device] || '📦'}</span>
                        <span>${loan.device}</span>
                    </div>
                    <div class="alert-info">
                        <div>Último usuario: ${loan.borrower}</div>
                        <div style="color: var(--warning-color);">${timeLeft} restantes</div>
                    </div>
                </div>
            `;
        });

        pendingList.innerHTML = html;
    } else {
        alertDiv.style.display = 'none';
    }
}

// Format time remaining
function formatTimeRemaining(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const totalMinutes = Math.floor(totalSeconds / 60);
    const totalHours = Math.floor(totalMinutes / 60);
    const totalDays = Math.floor(totalHours / 24);
    const totalMonths = Math.floor(totalDays / 30);
    const totalYears = Math.floor(totalDays / 365);
    
    if (totalYears > 0) {
        const remainingMonths = Math.floor((totalDays % 365) / 30);
        return remainingMonths > 0 ? `${totalYears} año(s) y ${remainingMonths} mes(es)` : `${totalYears} año(s)`;
    } else if (totalMonths > 0) {
        const remainingDays = totalDays % 30;
        return remainingDays > 0 ? `${totalMonths} mes(es) y ${remainingDays} día(s)` : `${totalMonths} mes(es)`;
    } else if (totalDays > 0) {
        const remainingHours = totalHours % 24;
        return remainingHours > 0 ? `${totalDays} día(s) y ${remainingHours}h` : `${totalDays} día(s)`;
    } else if (totalHours > 0) {
        const remainingMinutes = totalMinutes % 60;
        return remainingMinutes > 0 ? `${totalHours}h y ${remainingMinutes}min` : `${totalHours}h`;
    } else {
        return `${totalMinutes} min`;
    }
}

// Show history modal
function showHistory() {
    const modal = document.getElementById('historyModal');
    const tbody = document.getElementById('historyTableBody');
    
    const returnedLoans = loans.filter(l => l.status === 'returned');
    
    if (returnedLoans.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 30px;">No hay historial de devoluciones</td></tr>';
    } else {
        tbody.innerHTML = returnedLoans.map(loan => {
            const loanDate = new Date(loan.loanDate).toLocaleDateString('es-ES', {
                month: 'short', day: 'numeric', year: 'numeric'
            });
            const returnDate = new Date(loan.returnDate).toLocaleDateString('es-ES', {
                month: 'short', day: 'numeric', year: 'numeric'
            });

            return `
                <tr>
                    <td>
                        <div class="device-cell">
                            <span>${deviceIcons[loan.device] || '📦'}</span>
                            <span>${loan.device}</span>
                        </div>
                    </td>
                    <td>${loan.borrower}</td>
                    <td>${loanDate}</td>
                    <td>${returnDate}</td>
                    <td><span class="status-badge status-returned">Devuelto</span></td>
                </tr>
            `;
        }).join('');
    }

    modal.classList.add('active');
}

// Close history modal
function closeHistory() {
    document.getElementById('historyModal').classList.remove('active');
}

// Add notification
function addNotification(message) {
    const notifications = JSON.parse(localStorage.getItem('notifications')) || [];
    notifications.unshift({
        id: Date.now(),
        message: message,
        date: new Date().toISOString(),
        read: false
    });
    localStorage.setItem('notifications', JSON.stringify(notifications));
}

// Update reports
function updateReports() {
    const now = new Date();
    const thisMonth = loans.filter(l => {
        const loanDate = new Date(l.loanDate);
        return loanDate.getMonth() === now.getMonth() && loanDate.getFullYear() === now.getFullYear();
    });
    
    document.getElementById('reportMonthlyLoans').textContent = thisMonth.length;
    
    const returned = thisMonth.filter(l => l.status === 'returned');
    const onTime = returned.filter(l => new Date(l.returnDate) <= new Date(l.expectedReturn));
    
    document.getElementById('reportOnTime').textContent = onTime.length;
    document.getElementById('reportLate').textContent = returned.length - onTime.length;
    
    // Top users
    const userCounts = {};
    loans.forEach(l => {
        userCounts[l.borrower] = (userCounts[l.borrower] || 0) + 1;
    });
    const sortedUsers = Object.entries(userCounts).sort((a, b) => b[1] - a[1]).slice(0, 5);
    
    document.getElementById('topUsersList').innerHTML = sortedUsers.length > 0
        ? sortedUsers.map(([user, count]) => `
            <div class="report-stat">
                <span>${user.split(' - ')[0]}</span>
                <strong>${count} préstamos</strong>
            </div>
        `).join('')
        : '<p style="color: var(--text-secondary);">Sin datos disponibles</p>';
    
    // Top devices
    const deviceCounts = {};
    loans.forEach(l => {
        deviceCounts[l.device] = (deviceCounts[l.device] || 0) + 1;
    });
    const sortedDevices = Object.entries(deviceCounts).sort((a, b) => b[1] - a[1]).slice(0, 5);
    
    document.getElementById('topDevicesList').innerHTML = sortedDevices.length > 0
        ? sortedDevices.map(([device, count]) => `
            <div class="report-stat">
                <span>${deviceIcons[device] || '📦'} ${device}</span>
                <strong>${count} préstamos</strong>
            </div>
        `).join('')
        : '<p style="color: var(--text-secondary);">Sin datos disponibles</p>';
    
    // Average time
    if (returned.length > 0) {
        const totalTime = returned.reduce((acc, l) => {
            return acc + (new Date(l.returnDate) - new Date(l.loanDate));
        }, 0);
        const avgHours = Math.round(totalTime / returned.length / (1000 * 60 * 60));
        document.getElementById('reportAvgTime').textContent = avgHours;
    }
}

// Export as CSV
function exportCSV() {
    const headers = ['Dispositivo', 'Empleado', 'Fecha Préstamo', 'Fecha Esperada', 'Fecha Devolución', 'Estado'];
    const rows = loans.map(l => [
        l.device,
        l.borrower,
        new Date(l.loanDate).toLocaleDateString('es-ES'),
        new Date(l.expectedReturn).toLocaleDateString('es-ES'),
        l.returnDate ? new Date(l.returnDate).toLocaleDateString('es-ES') : '',
        l.status === 'active' ? 'Activo' : 'Devuelto'
    ]);
    
    const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
    downloadFile(csvContent, 'prestamos.csv', 'text/csv');
}

// Export as JSON
function exportJSON() {
    const data = {
        loans: loans,
        employees: employees,
        devices: devices,
        exportDate: new Date().toISOString()
    };
    
    const jsonContent = JSON.stringify(data, null, 2);
    downloadFile(jsonContent, 'backup_prestamos.json', 'application/json');
}

// Print report
function printReport() {
    window.print();
}

// Download file
function downloadFile(content, filename, type) {
    const blob = new Blob([content], { type: type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}

// Save settings
function saveSettings() {
    settings = {
        alerts: document.getElementById('settingAlerts').checked,
        alertDays: parseInt(document.getElementById('settingAlertDays').value),
        defaultTime: parseInt(document.getElementById('settingDefaultTime').value)
    };
    localStorage.setItem('settings', JSON.stringify(settings));
}

// Load settings
function loadSettings() {
    document.getElementById('settingAlerts').checked = settings.alerts;
    document.getElementById('settingAlertDays').value = settings.alertDays;
    document.getElementById('settingDefaultTime').value = settings.defaultTime;
    document.getElementById('returnTime').value = settings.defaultTime;
}

// Clear all data
function clearAllData() {
    if (confirm('¿Está seguro de borrar TODOS los datos? Esta acción no se puede deshacer.')) {
        if (confirm('ÚLTIMA OPORTUNIDAD: Se borrarán todos los préstamos, empleados y dispositivos. ¿Continuar?')) {
            localStorage.clear();
            location.reload();
        }
    }
}

// Save loans to localStorage
function saveLoans() {
    localStorage.setItem('loans', JSON.stringify(loans));
}

// Check pending returns every minute
setInterval(checkPendingReturns, 60000);
