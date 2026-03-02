// ============================================
// MAGIC MAID CLEANING — Shared Utilities & i18n
// ============================================

// ---------- Translations ----------
export const translations = {
    en: {
        // Navigation
        dashboard: "Dashboard", clients: "Clients", employees: "Employees",
        assignments: "Assignments", reports: "Reports", tasks: "Tasks & Checklists",
        // Auth
        login: "Log In", logout: "Logout", email: "Email", password: "Password",
        forgotPassword: "Forgot password?", resetPassword: "Reset Password",
        sendResetLink: "Send Reset Link", backToLogin: "Back to Login",
        loginTitle: "Welcome Back", loginSubtitle: "Sign in to your account",
        resetTitle: "Reset Password", resetSubtitle: "Enter your email to receive a reset link",
        resetSent: "Password reset email sent! Check your inbox.",
        // Common
        save: "Save", cancel: "Cancel", delete: "Delete", edit: "Edit",
        view: "View", add: "Add", close: "Close", confirm: "Confirm",
        search: "Search...", loading: "Loading...", noResults: "No results found",
        actions: "Actions", status: "Status", date: "Date", time: "Time",
        name: "Name", phone: "Phone", address: "Address", notes: "Notes",
        yes: "Yes", no: "No", all: "All", active: "Active", inactive: "Inactive",
        // Dashboard
        activeClients: "Active Clients", fieldTeam: "Field Team",
        assignmentsToday: "Assignments Today", revenueMonth: "Revenue This Month",
        todaysAssignments: "Today's Assignments", recentActivity: "Recent Activity",
        newAssignment: "+ New Assignment",
        // Clients
        addClient: "+ Add Client", editClient: "Edit Client",
        clientCode: "Client Code", clientName: "Client Name",
        propertyType: "Property Type", residential: "Residential",
        airbnb: "Airbnb", office: "Office", other: "Other",
        accessNotes: "Access Notes", addresses: "Addresses",
        deleteClientConfirm: "Are you sure you want to delete this client?",
        // Properties
        addProperty: "+ Add Property", editProperty: "Edit Property",
        serviceType: "Service Type", standard: "Standard", deep: "Deep Clean",
        moveInOut: "Move In/Out", airbnbClean: "Airbnb", expectedHours: "Expected Hours",
        price: "Price", customTasks: "Custom Tasks",
        // Employees
        addEmployee: "+ Add Employee", editEmployee: "Edit Employee",
        todaysJobs: "Today's Jobs", monthCompleted: "Month Completed",
        viewHistory: "View History", deactivate: "Deactivate", activate: "Activate",
        // Tasks
        generalChecklist: "General Checklist", clientSpecific: "Client-Specific Tasks",
        addTask: "+ Add Task", taskName: "Task Name", category: "Category",
        kitchen: "Kitchen", bathroom: "Bathroom", bedroom: "Bedroom",
        livingRoom: "Living Room",
        // Assignments
        assignmentList: "Assignment List", calendarView: "Calendar View",
        assign: "+ Assign", selectClient: "Select Client",
        selectProperty: "Select Property", selectEmployee: "Select Employee",
        // Status
        completed: "Completed", inProgress: "In Progress", pending: "Pending",
        // Reports
        totalRevenue: "Total Revenue", avgPrice: "Avg Price/Job",
        totalCompleted: "Total Completed", mostRequested: "Most Requested",
        exportCSV: "Export CSV", today: "Today", thisWeek: "This Week",
        thisMonth: "This Month", lastMonth: "Last Month", allTime: "All Time",
        revenueByWeek: "Revenue by Week",
        // Employee view
        todaysAssignmentsEmp: "Today's Assignments",
        startJob: "Start Job →", continueJob: "Continue →",
        viewCompleted: "View Completed", markComplete: "Mark as Complete",
        back: "Back", tasksCompleted: "tasks completed",
        generalTasks: "General Tasks", clientTasks: "Client-Specific Tasks",
        greeting_morning: "Good morning", greeting_afternoon: "Good afternoon",
        greeting_evening: "Good evening",
        // Misc
        employee: "Employee", client: "Client", service: "Service",
        deleteConfirm: "Are you sure?", deleteWarning: "This action cannot be undone.",
        noAssignments: "No assignments yet", noClients: "No clients yet",
        noEmployees: "No employees yet", noTasks: "No tasks yet",
        assignmentHistory: "Assignment History",
        properties: "Properties", details: "Details"
    },
    es: {
        // Navigation
        dashboard: "Panel", clients: "Clientes", employees: "Empleados",
        assignments: "Asignaciones", reports: "Reportes", tasks: "Tareas",
        // Auth
        login: "Iniciar Sesión", logout: "Cerrar Sesión", email: "Correo Electrónico",
        password: "Contraseña", forgotPassword: "¿Olvidó su contraseña?",
        resetPassword: "Restablecer Contraseña", sendResetLink: "Enviar Enlace",
        backToLogin: "Volver al Inicio", loginTitle: "Bienvenido",
        loginSubtitle: "Inicie sesión en su cuenta",
        resetTitle: "Restablecer Contraseña",
        resetSubtitle: "Ingrese su correo para recibir un enlace de restablecimiento",
        resetSent: "¡Correo de restablecimiento enviado! Revise su bandeja de entrada.",
        // Common
        save: "Guardar", cancel: "Cancelar", delete: "Eliminar", edit: "Editar",
        view: "Ver", add: "Agregar", close: "Cerrar", confirm: "Confirmar",
        search: "Buscar...", loading: "Cargando...", noResults: "Sin resultados",
        actions: "Acciones", status: "Estado", date: "Fecha", time: "Hora",
        name: "Nombre", phone: "Teléfono", address: "Dirección", notes: "Notas",
        yes: "Sí", no: "No", all: "Todos", active: "Activo", inactive: "Inactivo",
        // Dashboard
        activeClients: "Clientes Activos", fieldTeam: "Equipo de Campo",
        assignmentsToday: "Asignaciones Hoy", revenueMonth: "Ingresos del Mes",
        todaysAssignments: "Asignaciones de Hoy", recentActivity: "Actividad Reciente",
        newAssignment: "+ Nueva Asignación",
        // Clients
        addClient: "+ Agregar Cliente", editClient: "Editar Cliente",
        clientCode: "Código", clientName: "Nombre del Cliente",
        propertyType: "Tipo de Propiedad", residential: "Residencial",
        airbnb: "Airbnb", office: "Oficina", other: "Otro",
        accessNotes: "Notas de Acceso", addresses: "Direcciones",
        deleteClientConfirm: "¿Está seguro de que desea eliminar este cliente?",
        // Properties
        addProperty: "+ Agregar Propiedad", editProperty: "Editar Propiedad",
        serviceType: "Tipo de Servicio", standard: "Estándar", deep: "Limpieza Profunda",
        moveInOut: "Entrada/Salida", airbnbClean: "Airbnb", expectedHours: "Horas Estimadas",
        price: "Precio", customTasks: "Tareas Personalizadas",
        // Employees
        addEmployee: "+ Agregar Empleado", editEmployee: "Editar Empleado",
        todaysJobs: "Trabajos Hoy", monthCompleted: "Completados del Mes",
        viewHistory: "Ver Historial", deactivate: "Desactivar", activate: "Activar",
        // Tasks
        generalChecklist: "Lista General", clientSpecific: "Tareas por Cliente",
        addTask: "+ Agregar Tarea", taskName: "Nombre de Tarea", category: "Categoría",
        kitchen: "Cocina", bathroom: "Baño", bedroom: "Dormitorio",
        livingRoom: "Sala de Estar",
        // Assignments
        assignmentList: "Lista de Asignaciones", calendarView: "Vista de Calendario",
        assign: "+ Asignar", selectClient: "Seleccionar Cliente",
        selectProperty: "Seleccionar Propiedad", selectEmployee: "Seleccionar Empleado",
        // Status
        completed: "Completado", inProgress: "En Progreso", pending: "Pendiente",
        // Reports
        totalRevenue: "Ingresos Totales", avgPrice: "Precio Promedio",
        totalCompleted: "Total Completados", mostRequested: "Más Solicitado",
        exportCSV: "Exportar CSV", today: "Hoy", thisWeek: "Esta Semana",
        thisMonth: "Este Mes", lastMonth: "Mes Pasado", allTime: "Todo",
        revenueByWeek: "Ingresos por Semana",
        // Employee view
        todaysAssignmentsEmp: "Asignaciones de Hoy",
        startJob: "Iniciar Trabajo →", continueJob: "Continuar →",
        viewCompleted: "Ver Completado", markComplete: "Marcar como Completo",
        back: "Atrás", tasksCompleted: "tareas completadas",
        generalTasks: "Tareas Generales", clientTasks: "Tareas del Cliente",
        greeting_morning: "Buenos días", greeting_afternoon: "Buenas tardes",
        greeting_evening: "Buenas noches",
        // Misc
        employee: "Empleado", client: "Cliente", service: "Servicio",
        deleteConfirm: "¿Está seguro?", deleteWarning: "Esta acción no se puede deshacer.",
        noAssignments: "Sin asignaciones", noClients: "Sin clientes",
        noEmployees: "Sin empleados", noTasks: "Sin tareas",
        assignmentHistory: "Historial de Asignaciones",
        properties: "Propiedades", details: "Detalles"
    }
};

// ---------- Language Manager ----------
export function getLang() {
    return localStorage.getItem('mmc-lang') || 'en';
}

export function setLang(lang) {
    localStorage.setItem('mmc-lang', lang);
    applyTranslations();
}

export function t(key) {
    const lang = getLang();
    return (translations[lang] && translations[lang][key]) || translations.en[key] || key;
}

export function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
            el.placeholder = t(key);
        } else {
            el.textContent = t(key);
        }
    });
}

// ---------- Toast Notifications ----------
let toastContainer = null;

function ensureToastContainer() {
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container';
        document.body.appendChild(toastContainer);
    }
}

export function showToast(message, type = 'info') {
    ensureToastContainer();
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icons = { success: '✓', error: '✕', info: 'ℹ' };
    toast.innerHTML = `<span>${icons[type] || 'ℹ'}</span><span>${message}</span>`;
    toastContainer.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// ---------- Modal Utilities ----------
export function openModal(modalEl) {
    modalEl.classList.remove('hidden', 'closing');
    modalEl.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

export function closeModal(modalEl) {
    modalEl.classList.add('closing');
    setTimeout(() => {
        modalEl.style.display = 'none';
        modalEl.classList.remove('closing');
        modalEl.classList.add('hidden');
        document.body.style.overflow = '';
    }, 200);
}

// ---------- Skeleton Loading ----------
export function showSkeleton(container, count = 3) {
    container.innerHTML = '';
    for (let i = 0; i < count; i++) {
        const sk = document.createElement('div');
        sk.className = 'skeleton skeleton-card';
        sk.style.marginBottom = '12px';
        container.appendChild(sk);
    }
}

// ---------- Formatting Helpers ----------
export function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency', currency: 'USD'
    }).format(amount || 0);
}

export function formatDate(dateStr) {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatTime(timeStr) {
    if (!timeStr) return '';
    const [h, m] = timeStr.split(':');
    const hour = parseInt(h);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    return `${hour > 12 ? hour - 12 : hour || 12}:${m} ${ampm}`;
}

export function formatDateTime(timestamp) {
    if (!timestamp) return '';
    const d = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return d.toLocaleDateString('en-US', {
        month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit'
    });
}

export function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return t('greeting_morning');
    if (hour < 18) return t('greeting_afternoon');
    return t('greeting_evening');
}

export function getTodayStr() {
    return new Date().toISOString().slice(0, 10);
}

export function getInitials(name) {
    if (!name) return '?';
    return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

// ---------- Client Code Generation ----------
export function generateClientCode(existingCodes) {
    let maxNum = 0;
    (existingCodes || []).forEach(code => {
        const match = code.match(/MM-(\d+)/);
        if (match) maxNum = Math.max(maxNum, parseInt(match[1]));
    });
    return `MM-${String(maxNum + 1).padStart(4, '0')}`;
}

// ---------- Form Validation ----------
export function validateForm(formEl) {
    let valid = true;
    formEl.querySelectorAll('[required]').forEach(input => {
        const errEl = input.parentElement.querySelector('.error-msg');
        if (!input.value.trim()) {
            input.classList.add('error');
            if (errEl) errEl.textContent = 'This field is required';
            valid = false;
        } else {
            input.classList.remove('error');
            if (errEl) errEl.textContent = '';
        }
    });
    return valid;
}

export function clearForm(formEl) {
    formEl.reset();
    formEl.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
    formEl.querySelectorAll('.error-msg').forEach(el => el.textContent = '');
}

// ---------- Debounce ----------
export function debounce(fn, delay = 300) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    };
}

// ---------- Confirm Dialog ----------
export function confirmAction(message, onConfirm) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
        <div class="modal" style="max-width:400px">
            <div class="modal-body confirm-dialog">
                <i>⚠️</i>
                <h3>${t('deleteConfirm')}</h3>
                <p>${message}</p>
                <div style="display:flex;gap:12px;justify-content:center">
                    <button class="btn btn-secondary cancel-btn">${t('cancel')}</button>
                    <button class="btn btn-danger confirm-btn">${t('confirm')}</button>
                </div>
            </div>
        </div>`;
    document.body.appendChild(overlay);
    overlay.querySelector('.cancel-btn').onclick = () => {
        overlay.classList.add('closing');
        setTimeout(() => overlay.remove(), 200);
    };
    overlay.querySelector('.confirm-btn').onclick = () => {
        overlay.classList.add('closing');
        setTimeout(() => overlay.remove(), 200);
        onConfirm();
    };
}

// ---------- Sidebar Active State ----------
export function initSidebar() {
    const currentPage = window.location.pathname.split('/').pop();
    document.querySelectorAll('.sidebar-nav a').forEach(link => {
        const href = link.getAttribute('href').split('/').pop();
        if (href === currentPage) link.classList.add('active');
        else link.classList.remove('active');
    });

    // Mobile toggle
    const toggle = document.querySelector('.sidebar-toggle');
    const sidebar = document.querySelector('.sidebar');
    if (toggle && sidebar) {
        toggle.addEventListener('click', () => sidebar.classList.toggle('open'));
        document.addEventListener('click', (e) => {
            if (sidebar.classList.contains('open') && !sidebar.contains(e.target) && e.target !== toggle) {
                sidebar.classList.remove('open');
            }
        });
    }
}

// ---------- Export CSV ----------
export function exportToCSV(data, filename) {
    if (!data.length) return;
    const headers = Object.keys(data[0]);
    const rows = data.map(row => headers.map(h => `"${(row[h] || '').toString().replace(/"/g, '""')}"`).join(','));
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${filename}_${getTodayStr()}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
}

// ---------- Language Toggle Component ----------
export function createLangToggle() {
    const btn = document.querySelector('.lang-toggle');
    if (!btn) return;
    btn.textContent = getLang().toUpperCase();
    btn.addEventListener('click', () => {
        const newLang = getLang() === 'en' ? 'es' : 'en';
        setLang(newLang);
        btn.textContent = newLang.toUpperCase();
    });
}

console.log('📦 App utilities loaded');
